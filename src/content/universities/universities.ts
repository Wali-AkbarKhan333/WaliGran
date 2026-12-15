import { imamAbdulrahmanUniversity } from "@/content/universities/imam-abdulrahman-university";
import { kfupm } from "@/content/universities/kfupm";
import { kingAbdulazizUniversity } from "@/content/universities/king-abdulaziz-university";
import { kingSaudUniversity } from "@/content/universities/king-saud-university";
import { princeSultanUniversity } from "@/content/universities/prince-sultan-university";
import { princessNourahUniversity } from "@/content/universities/princess-nourah-university";
import { saudiElectronicUniversity } from "@/content/universities/saudi-electronic-university";
import type {
  UniversityEntry,
  UniversityProfile,
} from "@/content/universities/shared";
import { universityOfJeddah } from "@/content/universities/university-of-jeddah";
import type { University } from "@/types/university";

const entries: readonly UniversityEntry[] = [
  kingSaudUniversity,
  kfupm,
  princeSultanUniversity,
  kingAbdulazizUniversity,
  princessNourahUniversity,
  imamAbdulrahmanUniversity,
  universityOfJeddah,
  saudiElectronicUniversity,
];

export const universities: readonly University[] = entries.map(
  (entry) => entry.university
);

/** Page data for one university: headline, training panel, links and CTA. */
export function getUniversityProfile(universityId: string): UniversityProfile {
  const entry = entries.find((item) => item.university.id === universityId);

  if (!entry) {
    throw new Error(`No page profile for ${universityId}`);
  }

  return entry.profile;
}
