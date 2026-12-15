import { applyForJobsInSaudiArabia } from "@/content/resources/apply-for-jobs-in-saudi-arabia";
import { atsFriendlyCv } from "@/content/resources/ats-friendly-cv";
import { coopTrainingGuide } from "@/content/resources/coop-training-guide";
import { freshGraduateCv } from "@/content/resources/fresh-graduate-cv-no-experience";
import { graduateInterviewQuestions } from "@/content/resources/fresh-graduate-interview-questions";
import { applicationEmailAndCoverLetter } from "@/content/resources/job-application-email-cover-letter";
import { interviewPreparationGuide } from "@/content/resources/job-interview-preparation-guide";
import { linkedinProfileGuide } from "@/content/resources/linkedin-profile-guide";
import { professionalCvGuide } from "@/content/resources/professional-cv-guide";
import { tamheerGuide } from "@/content/resources/tamheer-program-guide";
import type { Resource } from "@/types/resource";

export const resources: readonly Resource[] = [
  professionalCvGuide,
  interviewPreparationGuide,
  linkedinProfileGuide,
  applyForJobsInSaudiArabia,
  freshGraduateCv,
  atsFriendlyCv,
  graduateInterviewQuestions,
  applicationEmailAndCoverLetter,
  coopTrainingGuide,
  tamheerGuide,
];
