import { TranslationKey } from "@app-types/translations.types";
import { SectionProps } from "@app-types/profile-data.types";
import { TechItem } from "@components/common/TechPill/TechPill";

export interface ProjectLink {
  url: string;
  /** Label from `actions`; also picks the icon (sourceCodeHere → code, dockerHub → docker, others → arrow). */
  labelKey: keyof ProjectActionsTranslations;
}

export interface ProjectItem {
  id: string;
  image: string;
  /** Single link (kept for backward compatibility). Prefer `links`. */
  link?: string;
  linkTextKey?: keyof ProjectActionsTranslations;
  /** Several links, e.g. live demo + source code. Takes precedence over `link`. */
  links?: ProjectLink[];
  live?: boolean; // Whether the project is still actively maintained (default: true)
  /** Shown as a large tile at the top of the grid. */
  featured?: boolean;
  /** Non-featured tile spanning the full row, e.g. a last project that would otherwise sit alone. */
  wide?: boolean;
  technologies?: TechItem[];
  year?: string;
}

export interface ProjectsData {
  projects: ProjectItem[];
}

export interface ProjectsProps extends SectionProps<ProjectsData> { }

// Define translations for this section
export interface ProjectsTranslations {
  intro: string;
  items: ProjectItemsTranslations;
  actions: ProjectActionsTranslations;
  categories?: { [key: string]: string }; // optional category labels
  /** Status badge labels. Optional: English defaults are used when missing. */
  status?: { active: string; archived: string };
  /** "Show {{count}} more projects" / "Show fewer projects". Optional: English defaults are used when missing. */
  showMore?: string;
  showLess?: string;
}

export interface ProjectActionsTranslations {
  tryIt: string;
  testIt: string;
  sourceCodeHere: string;
  dockerHub: string;
}

export interface ProjectItemsTranslations {
  [projectKey: string]: ProjectItemTranslations;
}

export interface ProjectItemTranslations {
  title: string;
  desc: string;
  category?: string; // optional per-item category override
}

// Helper function for project translation keys
export function itemKey(
  id: string,
  property: keyof ProjectItemTranslations
): TranslationKey {
  return `sections.projects.items.${id}.${property}` as TranslationKey;
}

// Helper function for action translation keys
export function actionKey(
  action: keyof ProjectActionsTranslations
): TranslationKey {
  return `sections.projects.actions.${action}` as TranslationKey;
}

// Helper function for category translation keys
export function categoryKey(key: string): TranslationKey {
  return `sections.projects.categories.${key}` as TranslationKey;
}

// Extend the section type registry
declare module "../../../types/profile-data.types" {
  interface SectionTypeRegistry {
    projects: ProjectsData;
  }
}

// Extend the translation registry map
declare module "../../../types/translations.types" {
  interface SectionTranslationRegistryMap {
    projects: ProjectsTranslations;
  }
}
