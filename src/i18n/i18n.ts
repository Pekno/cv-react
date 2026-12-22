import i18n, { ResourceKey } from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import profileData from "@profile-data";

// Declare the global variable for TypeScript
declare const __USE_EXAMPLE_DATA__: boolean;

// Dynamic import of all locale files
const localeModules = import.meta.glob("./locales/*.{ts,js,json}", {
  eager: true,
});

// Extract the language code from the file path and build resources dynamically
const resources: Record<string, { translation: ResourceKey }> = {};

Object.entries(localeModules).forEach(([path, module]) => {
  // Skip example files unless we're in demo mode
  const isExampleFile = path.includes(".example.");
  if (
    (isExampleFile && !__USE_EXAMPLE_DATA__) ||
    (!isExampleFile && __USE_EXAMPLE_DATA__)
  ) {
    return;
  }
  // Extract language code from path (e.g., './locales/en.ts' -> 'en')
  const match = path
    .replace(".example", "")
    .match(/\.\/locales\/(.+)\.(ts|js|json)$/);

  if (match && match[1]) {
    const langCode = match[1];

    // Add to resources
    resources[langCode] = {
      // The actual content might be in default (for ESM) or directly in the module (for JSON)
      translation: ((module as Record<string, unknown>)["default"] ?? module) as ResourceKey,
    };
  }
});

// Derive supported languages directly from the resources object
const supportedLngs = Object.keys(resources);

// Make sure we have at least one language
if (supportedLngs.length === 0) {
  throw new Error("No locale files found in the locales directory");
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: profileData.meta.defaultLang,
    supportedLngs,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["path", "localStorage", "navigator"],
      lookupFromPathIndex: 0,
      caches: ["localStorage"],
    },
  });

// Each language is prerendered with its own <title> and lang; a switch in the app must update them too
const syncHead = (): void => {
  const lng = i18n.resolvedLanguage ?? i18n.language;
  if (!lng) return;
  document.documentElement.lang = lng;
  const about = i18n.getResource(lng, "translation", "sections.about") as
    | { jobTitle?: string; jobTitleHighlight?: string }
    | undefined;
  const role = `${about?.jobTitle ?? ""} ${about?.jobTitleHighlight ?? ""}`.trim();
  document.title = role ? `${profileData.meta.name} | ${role}` : profileData.meta.name;
};
i18n.on("languageChanged", syncHead);
syncHead();

export default i18n;
