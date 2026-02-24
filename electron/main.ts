import { app, BrowserWindow, dialog, shell } from "electron";
import path from "node:path";
import http from "node:http";
import fs from "node:fs";
import type { ServerResponse } from "node:http";
import type { ConfigFile, SavedSettings } from "../src/website/server/saved_settings.ts";

const isDev = !app.isPackaged;

function getResourcePath(...segments: string[]): string {
    if (isDev) {
        return path.join(app.getAppPath(), "..", ...segments);
    }
    return path.join(process.resourcesPath, ...segments);
}

const localDevPath = getResourcePath("local-dev");
const soundfontsPath = getResourcePath("soundfonts");
const packageJSONPath = getResourcePath("package.json");
const configPath = path.join(app.getPath("userData"), "config.json");

const DEFAULT_CONFIG: ConfigFile = {
    lastUsedSf2: null,
    settings: {
        keyboard: {
            mode: "light",
            selectedChannel: 0,
            show: true,
            forceMaxVelocity: false,
            autoRange: false,
            keyRange: { max: 127, min: 0 }
        },
        interface: {
            layout: "downwards",
            language: "en",
            mode: "dark"
        },
        midi: { output: null, input: null },
        renderer: {
            renderingMode: 0,
            renderNotes: true,
            keyRange: { min: 0, max: 127 },
            noteAfterTriggerTimeMs: 0,
            noteFallingTimeMs: 1000,
            drawActiveNotes: true,
            stabilizeWaveforms: true,
            amplifier: 2,
            logarithmicFrequency: true,
            waveformThickness: 2,
            sampleSize: 1024,
            dynamicGain: false,
            showVisualPitch: true,
            renderDotDisplay: true,
            exponentialGain: true
        }
    }
};

function loadConfig(): ConfigFile {
    try {
        const raw = fs.readFileSync(configPath, "utf-8");
        return JSON.parse(raw) as ConfigFile;
    } catch {
        return { ...DEFAULT_CONFIG };
    }
}

function saveConfig(config: ConfigFile) {
    fs.writeFileSync(configPath, JSON.stringify(config), "utf-8");
}

let config = loadConfig();

function isSoundBank(name: string): boolean {
    const n = name.toLowerCase();
    return n.endsWith(".sf2") || n.endsWith(".sf3") || n.endsWith(".sfogg") || n.endsWith(".dls");
}

function serveSfont(filePath: string, res: ServerResponse) {
    const stat = fs.statSync(filePath);
    const stream = fs.createReadStream(filePath);
    stream.on("error", () => {
        res.writeHead(404);
        res.end("Not found");
    });
    stream.once("open", () => {
        res.setHeader("Content-Type", "application/octet-stream");
        res.setHeader("Content-Length", stat.size);
        stream.pipe(res);
    });
    stream.on("end", () => {
        stream.close();
        res.end();
    });
}

function serveStaticFile(res: ServerResponse, filePath: string, mimeType?: string) {
    filePath = decodeURIComponent(filePath);
    const questionMark = filePath.split("?");
    if (questionMark.length === 2) {
        filePath = questionMark[0];
    }
    if (isSoundBank(filePath)) {
        filePath = path.join(soundfontsPath, path.basename(filePath));
        serveSfont(filePath, res);
        return;
    }
    let file: Buffer;
    try {
        file = fs.readFileSync(filePath);
    } catch {
        res.writeHead(404);
        res.end("Not found");
        return;
    }
    let headers: Record<string, string> = {};
    if (mimeType) {
        headers["Content-Type"] = mimeType;
    } else if (filePath.endsWith(".js")) {
        headers["Content-Type"] = "text/javascript";
    } else if (filePath.endsWith(".css")) {
        headers["Content-Type"] = "text/css";
    } else if (filePath.endsWith(".html")) {
        headers["Content-Type"] = "text/html";
    }
    res.writeHead(200, headers);
    res.end(file);
}

function startServer(): Promise<number> {
    return new Promise((resolve, reject) => {
        let port = 18181;

        const server = http.createServer(async (req, res) => {
            if (!req.url) return;
            const urlPath = req.url.split("?")[0];

            switch (urlPath) {
                case "/": {
                    serveStaticFile(
                        res,
                        path.join(localDevPath, "local_edition_index.html"),
                        "text/html"
                    );
                    break;
                }

                case "/soundfonts": {
                    let fileNames: string[];
                    try {
                        fileNames = fs.readdirSync(soundfontsPath).filter(isSoundBank);
                    } catch {
                        fileNames = [];
                    }
                    if (config.lastUsedSf2 && fileNames.includes(config.lastUsedSf2)) {
                        fileNames.splice(fileNames.indexOf(config.lastUsedSf2), 1);
                        fileNames.unshift(config.lastUsedSf2);
                    } else if (fileNames.length > 0) {
                        config.lastUsedSf2 = fileNames[0];
                    }
                    saveConfig(config);
                    res.writeHead(200, { "Content-Type": "application/json" });
                    res.end(JSON.stringify(fileNames.map((name) => ({ name }))));
                    break;
                }

                case "/setlastsf2": {
                    const urlObj = new URL(req.url, `http://localhost`);
                    config.lastUsedSf2 = urlObj.searchParams.get("sfname");
                    saveConfig(config);
                    res.writeHead(200, { "Content-Type": "text/plain" });
                    res.end("Soundfont updated");
                    break;
                }

                case "/savesettings": {
                    let body = "";
                    req.on("data", (chunk: Buffer) => {
                        body += chunk.toString();
                    });
                    req.on("end", () => {
                        config.settings = JSON.parse(body) as SavedSettings;
                        saveConfig(config);
                        res.writeHead(200, { "Content-Type": "text/plain" });
                        res.end("Settings saved");
                    });
                    break;
                }

                case "/getsettings": {
                    res.writeHead(200, { "Content-Type": "application/json" });
                    res.end(JSON.stringify(config.settings));
                    break;
                }

                case "/getversion": {
                    try {
                        const pkg = JSON.parse(
                            fs.readFileSync(packageJSONPath, "utf-8")
                        ) as { version: string };
                        res.writeHead(200, { "Content-Type": "text/plain" });
                        res.end(pkg.version);
                    } catch {
                        res.writeHead(200, { "Content-Type": "text/plain" });
                        res.end("unknown");
                    }
                    break;
                }

                default: {
                    serveStaticFile(res, path.join(localDevPath, urlPath));
                    break;
                }
            }
        });

        function tryListen() {
            server
                .listen(port, "127.0.0.1", () => resolve(port))
                .on("error", (e: NodeJS.ErrnoException) => {
                    if (e.code === "EADDRINUSE") {
                        port++;
                        tryListen();
                    } else {
                        reject(e);
                    }
                });
        }
        tryListen();
    });
}

let mainWindow: BrowserWindow | null = null;

async function createWindow(port: number) {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 800,
        minHeight: 600,
        title: "SpessaSynth",
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        },
        show: false
    });

    mainWindow.setMenuBarVisibility(false);

    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: "deny" };
    });

    mainWindow.once("ready-to-show", () => {
        mainWindow?.show();
    });

    await mainWindow.loadURL(`http://127.0.0.1:${port}`);

    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}

app.whenReady().then(async () => {
    try {
        const port = await startServer();
        console.info(`Embedded server running on port ${port}`);
        await createWindow(port);
    } catch (error) {
        dialog.showErrorBox(
            "SpessaSynth Error",
            `Failed to start: ${error instanceof Error ? error.message : String(error)}`
        );
        app.quit();
    }

    app.on("activate", async () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            const port = await startServer();
            await createWindow(port);
        }
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
