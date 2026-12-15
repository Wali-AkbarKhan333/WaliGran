import { aramcoRoute } from "@/content/companies/aramco";
import type { CompanyRoute } from "@/content/companies/company-route";
import { sabicRoute } from "@/content/companies/sabic";
import { stcRoute } from "@/content/companies/stc";

/** Page-only content by company slug. */
export const companyRoutes: Partial<Record<string, CompanyRoute>> = {
  "saudi-aramco": aramcoRoute,
  sabic: sabicRoute,
  stc: stcRoute,
};
