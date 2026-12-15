import { energyDetails } from "@/content/industries/energy";
import { financeDetails } from "@/content/industries/finance";
import type { IndustryDetails } from "@/content/industries/industry-details";
import { technologyDetails } from "@/content/industries/technology";

/** Page content for each industry, by slug. */
export const industryDetails: Readonly<Record<string, IndustryDetails>> = {
  technology: technologyDetails,
  energy: energyDetails,
  finance: financeDetails,
};
