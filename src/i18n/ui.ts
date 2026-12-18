import fr from './languages/fr.ts';
import en from './languages/en.ts';

export const languages = {
  en: "English",
  fr: "Français",
};

export const defaultLang = "fr";

export const ui = {
  en: en,
  fr: fr
} as const;