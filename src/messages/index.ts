import enCommon from "./en/common.json";
import enHome from "./en/home.json";
import enCareerPaths from "./en/career-paths.json";
import enSolutions from "./en/solutions.json";
import enResources from "./en/resources.json";
import enIndustries from "./en/industries.json";
import enCities from "./en/cities.json";
import enCompanies from "./en/companies.json";
import enUniversities from "./en/universities.json";
import enCareerTools from "./en/career-tools.json";
import enCareerAdvisor from "./en/career-advisor.json";
import enCareerMatch from "./en/career-match.json";
import enSkillsGap from "./en/skills-gap.json";
import enCvAnalyzer from "./en/cv-analyzer.json";
import enAtsScanner from "./en/ats-scanner.json";
import enCoverLetter from "./en/cover-letter.json";
import enInterviewCoach from "./en/interview-coach.json";
import enForms from "./en/forms.json";
import enPages from "./en/pages.json";

import arCommon from "./ar/common.json";
import arHome from "./ar/home.json";
import arCareerPaths from "./ar/career-paths.json";
import arSolutions from "./ar/solutions.json";
import arResources from "./ar/resources.json";
import arIndustries from "./ar/industries.json";
import arCities from "./ar/cities.json";
import arCompanies from "./ar/companies.json";
import arUniversities from "./ar/universities.json";
import arCareerTools from "./ar/career-tools.json";
import arCareerAdvisor from "./ar/career-advisor.json";
import arCareerMatch from "./ar/career-match.json";
import arSkillsGap from "./ar/skills-gap.json";
import arCvAnalyzer from "./ar/cv-analyzer.json";
import arAtsScanner from "./ar/ats-scanner.json";
import arCoverLetter from "./ar/cover-letter.json";
import arInterviewCoach from "./ar/interview-coach.json";

import arPages from "./ar/pages.json";
import arForms from "./ar/forms.json";
import enPricing from "./en/pricing.json";
import arPricing from "./ar/pricing.json";


export const messages = {
    en: {
        ...enCommon,
        ...enHome,
        ...enPages,
        ...enForms,
        ...enCareerPaths,
        ...enSolutions,
        ...enResources,
        ...enIndustries,
        ...enCities,
        ...enCompanies,
        ...enUniversities,
        ...enCareerTools,
        ...enCareerAdvisor,
        ...enCareerMatch,
        ...enSkillsGap,
        ...enCvAnalyzer,
        ...enAtsScanner,
        ...enCoverLetter,
        ...enInterviewCoach,
        ...enPricing,
      },
    
      ar: {
        ...arCommon,
        ...arHome,
        ...arPages,
        ...enForms,
        ...arCareerPaths,
        ...arSolutions,
        ...arResources,
        ...arIndustries,
        ...arCities,
        ...arCompanies,
        ...arUniversities,
        ...arCareerTools,
        ...arCareerAdvisor,
        ...arCareerMatch,
        ...arSkillsGap,
        ...arCvAnalyzer,
        ...arAtsScanner,
        ...arCoverLetter,
        ...arInterviewCoach,
        ...arPricing,
      },
} as const;