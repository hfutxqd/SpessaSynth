import { localeEnglish } from "./locale_en/locale.js";
import { localePolish } from "./locale_pl/locale.js";
import { localeJapanese } from "./locale_ja/locale.js";
import { localeFrench } from "./locale_fr/locale.js";
import { localePortuguese } from "./locale_pt/locale.js";
import { localeChinese } from "./locale_zh/locale.js";

export const DEFAULT_LOCALE = "en";
export const localeList = {
    en: localeEnglish,
    pl: localePolish,
    ja: localeJapanese,
    fr: localeFrench,
    pt: localePortuguese,
    zh: localeChinese
};

export type LocaleCode = keyof typeof localeList;

/**
 * Resolves the best matching locale from browser language tags.
 * Tries exact match first (e.g. "pt"), then base language (e.g. "zh-CN" -> "zh"),
 * then falls through navigator.languages for broader matches.
 */
export function getBestLocale(): LocaleCode {
    for (const tag of navigator.languages) {
        const lower = tag.toLowerCase();
        if (lower in localeList) {
            return lower as LocaleCode;
        }
        const base = lower.split("-")[0];
        if (base in localeList) {
            return base as LocaleCode;
        }
    }
    return DEFAULT_LOCALE;
}
