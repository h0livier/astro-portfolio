import { ui, defaultLang } from "./ui";
const showDefaultLang = false;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function getLangFromUrl(url: URL) {
  const path = url.pathname.startsWith(base)
    ? url.pathname.slice(base.length)
    : url.pathname;
  const [, lang] = path.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function getUrlForLang(lang: keyof typeof ui) {
  return lang === defaultLang ? `${base}/` : `${base}/${lang}`;
}

export function useTranslations(lang: keyof typeof ui) {
  const getTranslation = (dictionary: unknown, key: string): string | undefined => {
    let value: unknown = dictionary;

    for (const segment of key.split(".")) {
      if (typeof value !== "object" || value === null) return undefined;
      value = (value as Record<string, unknown>)[segment];
    }

    return typeof value === "string" ? value : undefined;
  };

  return function t(key: string) {
    return getTranslation(ui[lang], key)
      ?? getTranslation(ui[defaultLang], key)
      ?? key;
  };
}

export function useTranslatedPath(lang: keyof typeof ui) {
  return function translatePath(path: string, l: string = lang) {
    return !showDefaultLang && l === defaultLang ? path : `/${l}${path}`;
  };
}