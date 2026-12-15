import type {
  LocalizedStringList,
  LocalizedText,
} from "@/types/common";
import type {
  University,
  UniversityProgramArea,
} from "@/types/university";

export const t = (en: string, ar: string): LocalizedText => ({ en, ar });

export const list = (
  en: readonly string[],
  ar: readonly string[]
): LocalizedStringList => ({ en, ar });

export type UniversityField =
  | "computing"
  | "engineering"
  | "business"
  | "health"
  | "law"
  | "maritime"
  | "design"
  | "languages"
  | "tourism";

/** A degree area plus the first jobs it commonly feeds. */
export interface MappedProgramArea extends UniversityProgramArea {
  /** Positions in the university's `graduateOpportunities` list. */
  leadsTo: readonly number[];
}

/** Page data that has no place on the shared University type. */
export interface UniversityProfile {
  universityId: string;
  /** H1. The official name stays in `name`. */
  headline: LocalizedText;
  /** Campus town, only when it differs from the linked city page. */
  campus?: LocalizedText;
  programAreas: readonly MappedProgramArea[];
  training: {
    heading: LocalizedText;
    /** Official unit, portal or programme that students deal with. */
    unit: LocalizedText;
    unitUrl: string;
    unitRole: LocalizedText;
    facts: readonly { label: LocalizedText; value: LocalizedText }[];
  };
  /** One line for the comparison on the listing page. */
  trainingSummary: LocalizedText;
  /** Fields the listing page files this university under, and why. */
  fields: Partial<Record<UniversityField, LocalizedText>>;
  next: {
    heading: LocalizedText;
    items: readonly {
      href: string;
      title: LocalizedText;
      description: LocalizedText;
    }[];
  };
  cta: {
    title: LocalizedText;
    description: LocalizedText;
    whatsapp: LocalizedText;
  };
}

type UniversityInput = Omit<
  University,
  | "status"
  | "programAreas"
  | "careerConsiderations"
  | "developedSkills"
  | "studentEnvironments"
  | "updatedAt"
>;

export interface UniversityEntry {
  university: University;
  profile: UniversityProfile;
}

const none: LocalizedStringList = { en: [], ar: [] };

/**
 * Joins a university record with its page profile. The generic list fields of
 * the University type stay empty: the guide sections replaced them.
 */
export function defineUniversity(
  university: UniversityInput,
  profile: Omit<UniversityProfile, "universityId">
): UniversityEntry {
  return {
    university: {
      ...university,
      status: "published",
      programAreas: profile.programAreas,
      careerConsiderations: [],
      developedSkills: none,
      studentEnvironments: none,
      updatedAt: "2026-12-15",
    },
    profile: { ...profile, universityId: university.id },
  };
}
