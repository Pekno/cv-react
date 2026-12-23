import { SectionProps } from "@app-types/profile-data.types";
import { TranslationKey } from "@app-types/translations.types";
import { TechItem } from "@components/common/TechPill/TechPill";

export interface ExperienceItem {
  id: string;
  startDate: Date;
  endDate?: Date;
  companyName: string;
  companyLogo: string;
  technologies: TechItem[][];
  contexts: number[];
  isCurrent?: boolean;
  /** Shown as a badge beside the company name. */
  workMode?: WorkMode;
}

export type WorkMode = 'remote' | 'onsite';

export interface ExperiencesData {
  experiences: ExperienceItem[];
}

export interface ExperiencesProps extends SectionProps<ExperiencesData> {}

// Define translations for this section with array-based structure
export interface ExperiencesCompanyTranslations {
  jobTitle: string;
  /** Optional displayed company name, e.g. "Acme (acquired by Globex)". Set it in every language: a missing one falls back to the default language. */
  companyName?: string;
  contexts: string[];
  /** Optional headline wins (2–3 short lines), shown even when the card is collapsed. */
  highlights?: string[];
}

export interface ExperiencesTranslations {
  companies: {
    [experience: string]: ExperiencesCompanyTranslations;
  };
  /** Optional labels for the bullet list toggle (English defaults otherwise). */
  showMore?: string;
  showLess?: string;
  /** Optional work-mode badge labels (English defaults otherwise). */
  workModes?: { remote?: string; onsite?: string };
}

// Helper function for experience translation keys
export function experienceKey(
  id: string,
  property: keyof ExperiencesCompanyTranslations
): TranslationKey {
  return `sections.experiences.companies.${id}.${property}` as TranslationKey;
}

// Helper function for context translation keys
export function contextKey(id: string, contextIndex: number): TranslationKey {
  return `sections.experiences.companies.${id}.contexts.${contextIndex}` as TranslationKey;
}

// Extend the section type registry
declare module "../../../types/profile-data.types" {
  interface SectionTypeRegistry {
    experiences: ExperiencesData;
  }
}

// Extend the translation registry map
declare module "../../../types/translations.types" {
  interface SectionTranslationRegistryMap {
    experiences: ExperiencesTranslations;
  }
}
