import { SectionProps } from "@app-types/profile-data.types";
import { TechItem } from "@components/common/TechPill/TechPill";

export interface AboutData {
  /** Omit to compute it from the earliest experience start date. */
  yearsOfExperience?: number;
  /** Technologies shown as logo chips under the job title, with a "…" link to the Skills list. A plain string is shown as text. */
  stackFocus?: TechItem[] | string;
  location?: string;
}

export interface AboutProps extends SectionProps<AboutData> {}

// Define translations for this section
export interface AboutTranslations {
  jobTitle: string;
  jobTitleHighlight: string;
  /** Optional one-line value proposition shown under the job title. */
  tagline?: string;
  experienceYears: string;
  experienceLabel: string;
  summary: string;
  downloadResume: string;
  stackFocusLabel: string;
  locationLabel: string;
  /** Optional line under the location with a globe icon, e.g. "Remote" or "Hybrid". */
  workMode?: string;
  availabilityLabel: string;
  openForCollaboration: string;
}

// Extend the section type registry
declare module "../../../types/profile-data.types" {
  interface SectionTypeRegistry {
    about: AboutData;
  }
}

// Extend the translation registry map
declare module "../../../types/translations.types" {
  interface SectionTranslationRegistryMap {
    about: AboutTranslations;
  }
}
