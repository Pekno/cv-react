import { TranslationKey } from "@app-types/translations.types";
import { SectionProps } from "@app-types/profile-data.types";
import { TechItem } from "@components/common/TechPill/TechPill";

export interface InitiativeLink {
  url: string;
  /** Key into `sections.initiatives.actions`, e.g. "github" or "npm". */
  labelKey: string;
}

export interface InitiativeItem {
  id: string;
  year?: string;
  /** Optional screenshot or animation: one asset, or one per language ({ en, fr }). The card then spans the full row, media on the left. */
  image?: string | Record<string, string>;
  /** Optional links, e.g. the GitHub repository and the npm package. */
  links?: InitiativeLink[];
  technologies?: TechItem[];
}

export interface InitiativesData {
  items: InitiativeItem[];
}

export interface InitiativesProps extends SectionProps<InitiativesData> { }

export interface InitiativeTranslations {
  title: string;
  desc: string;
  /** Short label above the title, e.g. "Open source" or "Internal". */
  kind?: string;
}

export interface InitiativesTranslations {
  intro?: string;
  /** Link labels by `labelKey`, e.g. { github: "View on GitHub", npm: "View on npm" }. A missing label falls back to the key. */
  actions?: { [labelKey: string]: string };
  items: {
    [id: string]: InitiativeTranslations;
  };
}

export function initiativeKey(id: string, property: keyof InitiativeTranslations): TranslationKey {
  return `sections.initiatives.items.${id}.${property}` as TranslationKey;
}

declare module "../../../types/profile-data.types" {
  interface SectionTypeRegistry {
    initiatives: InitiativesData;
  }
}

declare module "../../../types/translations.types" {
  interface SectionTranslationRegistryMap {
    initiatives: InitiativesTranslations;
  }
}
