import path from "node:path";
import fs from "node:fs/promises";
import * as esbuild from "esbuild";
import metaUrlPlugin from "@chialab/esbuild-plugin-meta-url";
import { fileURLToPath } from "node:url";

const print = (t = "") => console.info(t);

export async function buildElectron() {
    const REPO_ROOT = path.resolve(
        path.dirname(fileURLToPath(import.meta.url)),
        "../.."
    );

    const WEBSITE_DIR = path.resolve(REPO_ROOT, "src/website");
    const WORKLET_NAME = "spessasynth_processor.min.js";
    const WORKLET_PATH = path.resolve(
        REPO_ROOT,
        `node_modules/spessasynth_lib/dist/${WORKLET_NAME}`
    );
    const SOUNDFONT_NAME = "GeneralUserGS.sf3";
    const ELECTRON_OUT = path.resolve(REPO_ROOT, "electron-dist");
    const LOCAL_DIR = path.resolve(ELECTRON_OUT, "local-dev");

    const printStep = (s: string) => {
        print("\n--------------------------");
        print(s);
        print("--------------------------");
    };

    print("Building SpessaSynth Electron App...");

    printStep("1) Clean electron-dist directory");
    await fs.rm(ELECTRON_OUT, { recursive: true, force: true });
    await fs.mkdir(LOCAL_DIR, { recursive: true });

    printStep("2) Copy web assets");

    await fs.cp(
        path.resolve(WEBSITE_DIR, "html/local_edition_index.html"),
        path.resolve(LOCAL_DIR, "local_edition_index.html")
    );
    await fs.cp(WORKLET_PATH, path.resolve(LOCAL_DIR, WORKLET_NAME));
    await fs.cp(
        path.resolve(WEBSITE_DIR, "favicon.ico"),
        path.resolve(LOCAL_DIR, "favicon.ico")
    );

    printStep("3) Build local edition frontend");

    const localInput = path.resolve(WEBSITE_DIR, "js/main/local_main.ts");
    const stylesInput = path.resolve(WEBSITE_DIR, "css/style.css");

    const browserOptions: esbuild.BuildOptions = {
        minify: true,
        bundle: true,
        treeShaking: true,
        format: "esm",
        platform: "browser",
        logLevel: "info",
        tsconfig: path.resolve(REPO_ROOT, "tsconfig.json")
    };

    await esbuild.build({
        plugins: [metaUrlPlugin()],
        entryPoints: [localInput],
        splitting: true,
        ...browserOptions,
        outdir: LOCAL_DIR
    });

    await esbuild.build({
        entryPoints: [stylesInput],
        ...browserOptions,
        outfile: path.resolve(LOCAL_DIR, "style.min.css")
    });

    printStep("4) Build Electron main process");

    const electronMain = path.resolve(REPO_ROOT, "electron/main.ts");

    await esbuild.build({
        entryPoints: [electronMain],
        bundle: true,
        minify: true,
        treeShaking: true,
        platform: "node",
        target: "node20",
        format: "cjs",
        outfile: path.resolve(ELECTRON_OUT, "main.js"),
        external: ["electron"],
        tsconfig: path.resolve(REPO_ROOT, "tsconfig.json"),
        logLevel: "info"
    });

    printStep("5) Copy package.json and soundfonts");

    const pkg = JSON.parse(
        await fs.readFile(path.resolve(REPO_ROOT, "package.json"), "utf-8")
    ) as Record<string, unknown>;

    const electronPkg = {
        name: pkg.name,
        version: pkg.version,
        main: "main.js",
        private: true
    };
    await fs.writeFile(
        path.resolve(ELECTRON_OUT, "package.json"),
        JSON.stringify(electronPkg, null, 4)
    );

    const sfOutDir = path.resolve(ELECTRON_OUT, "soundfonts");
    await fs.mkdir(sfOutDir, { recursive: true });
    await fs.cp(
        path.resolve(REPO_ROOT, "soundfonts", SOUNDFONT_NAME),
        path.resolve(sfOutDir, SOUNDFONT_NAME)
    );

    print("\n✅ Electron build complete!");
    print(` • electron-dist/  ← Ready for electron-builder`);
}

buildElectron().catch((err) => {
    console.error("Electron build failed:", err);
    process.exit(1);
});
