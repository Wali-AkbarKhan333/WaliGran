"use client";

import { useState } from "react";

import { requestTool, type ToolSharedCopy } from "@/components/tools/shared/copy";
import { DirectionList } from "@/components/tools/shared/DirectionList";
import {
  ChoiceField,
  FieldError,
  SelectField,
  TextField,
} from "@/components/tools/shared/fields";
import {
  NextMove,
  NumberedAdvice,
  ResultBand,
  ResultHeading,
} from "@/components/tools/shared/ResultBand";
import { ToolForm, type FieldErrors } from "@/components/tools/shared/ToolForm";
import type messages from "@/messages/en/career-advisor.json";
import type {
  CareerAdvisorDirection,
  CareerAdvisorExperienceLevel,
  CareerAdvisorPriority,
  CareerAdvisorResult,
  CareerAdvisorWorkPreference,
} from "@/types/career-advisor";
import type { Locale } from "@/types/common";

interface CareerAdvisorToolProps {
  locale: Locale;
  copy: (typeof messages)["CareerAdvisorQuestionnaire"];
  shared: ToolSharedCopy;
}

type Work = CareerAdvisorWorkPreference;

const textKeys = ["study", "skills", "goal"] as const;

/** Which kinds of work feed each direction in lib/career-advisor. */
const sources: Record<CareerAdvisorDirection, readonly Work[]> = {
  "software-development": ["technical-problems", "data-and-research"],
  "data-analytics": ["data-and-research"],
  cybersecurity: ["security-and-risk", "technical-problems"],
  "business-management": [
    "people-and-leadership",
    "planning-and-coordination",
    "communication-and-creativity",
  ],
  "project-management": [
    "planning-and-coordination",
    "people-and-leadership",
    "security-and-risk",
  ],
  "marketing-communication": ["communication-and-creativity"],
};

export function CareerAdvisorTool({
  locale,
  copy,
  shared,
}: Readonly<CareerAdvisorToolProps>) {
  const [interests, setInterests] = useState<Work[]>([]);
  const [strengths, setStrengths] = useState<Work[]>([]);
  const [priorities, setPriorities] = useState<CareerAdvisorPriority[]>([]);
  const [experience, setExperience] =
    useState<CareerAdvisorExperienceLevel>("none");
  const [text, setText] = useState({ study: "", skills: "", goal: "" });
  const [outcome, setOutcome] = useState<{
    result: CareerAdvisorResult;
    reasons: Record<string, string[]>;
  } | null>(null);

  async function advise() {
    const data = await requestTool<{ result: CareerAdvisorResult }>(
      "/api/tools/career-advisor",
      {
        locale,
        answers: {
          interests,
          strengths,
          priorities,
          experienceLevel: experience,
          fieldOfStudy: text.study,
          currentSkills: text.skills,
          careerGoal: text.goal,
          // Required by the route but not worth asking: neither explains a result.
          educationLevel: "other",
          preferredEnvironment: "-",
        },
      }
    );

    const describe = (work: Work) => {
      const isGood = strengths.includes(work);
      const pattern = !interests.includes(work)
        ? copy.result.good
        : isGood
          ? copy.result.both
          : copy.result.likes;

      return pattern.replace("{work}", copy.work[work]);
    };

    setOutcome({
      result: data.result,
      reasons: Object.fromEntries(
        data.result.directions.map(({ id }) => [
          id,
          sources[id]
            .filter(
              (work) => interests.includes(work) || strengths.includes(work)
            )
            .map(describe),
        ])
      ),
    });
  }

  return (
    <>
      <ToolForm
        copy={shared.form}
        submitLabel={copy.form.submit}
        busyLabel={copy.form.busy}
        errorMessage={shared.form.failed}
        onSubmit={advise}
        steps={[
          {
            title: copy.form.workTitle,
            description: copy.form.workHelp,
            validate: (): FieldErrors =>
              interests.length === 0 || strengths.length === 0
                ? { "advisor-work": copy.form.workError }
                : {},
            render: (errors) => (
              <div
                id="advisor-work"
                tabIndex={-1}
                role="group"
                aria-label={copy.form.workTitle}
                aria-describedby={
                  errors["advisor-work"] ? "advisor-work-error" : undefined
                }
                className="focus:outline-none"
              >
                <ul className="divide-y divide-[var(--gray-200)] border-y border-[var(--gray-200)]">
                  {(Object.entries(copy.work) as [Work, string][]).map(
                    ([work, label]) => (
                      <li key={work} className="py-2">
                        <fieldset>
                          <legend className="pt-1 font-medium leading-snug text-[var(--text-primary)]">
                            {label}
                          </legend>
                          <div className="flex flex-wrap gap-x-6">
                            <WorkCheckbox
                              label={copy.form.enjoy}
                              work={work}
                              chosen={interests}
                              onChange={setInterests}
                            />
                            <WorkCheckbox
                              label={copy.form.goodAt}
                              work={work}
                              chosen={strengths}
                              onChange={setStrengths}
                            />
                          </div>
                        </fieldset>
                      </li>
                    )
                  )}
                </ul>
                <FieldError id="advisor-work">
                  {errors["advisor-work"]}
                </FieldError>
              </div>
            ),
          },
          {
            title: copy.form.prioritiesTitle,
            description: copy.form.prioritiesHelp,
            validate: (): FieldErrors =>
              priorities.length === 0
                ? { "advisor-priorities": shared.form.chooseOne }
                : {},
            render: (errors) => (
              <ChoiceField
                id="advisor-priorities"
                type="checkbox"
                hideLabel
                label={copy.form.prioritiesTitle}
                values={priorities}
                onChange={setPriorities}
                options={copy.priorities}
                error={errors["advisor-priorities"]}
              />
            ),
          },
          {
            title: copy.form.backgroundTitle,
            validate: () =>
              Object.fromEntries(
                textKeys
                  .filter((key) => !text[key].trim())
                  .map((key) => [`advisor-${key}`, copy.form.textError])
              ),
            render: (errors) => (
              <>
                {textKeys.map((key) => (
                  <TextField
                    key={key}
                    id={`advisor-${key}`}
                    label={copy.fields[key].label}
                    placeholder={copy.fields[key].placeholder}
                    rows={key === "study" ? undefined : 2}
                    maxLength={1000}
                    value={text[key]}
                    onChange={(value) =>
                      setText((current) => ({ ...current, [key]: value }))
                    }
                    error={errors[`advisor-${key}`]}
                  />
                ))}
                <SelectField
                  id="advisor-experience"
                  label={copy.form.experience}
                  value={experience}
                  onChange={setExperience}
                  options={copy.experience}
                />
              </>
            ),
          },
        ]}
      />

      {outcome ? (
        <ResultBand
          resultKey={outcome}
          title={copy.result.title.replace(
            "{direction}",
            outcome.result.directions[0].title
          )}
          description={copy.result.description}
        >
          <DirectionList
            copy={shared.directions}
            directions={outcome.result.directions}
            reasons={outcome.reasons}
          />
          <div>
            <ResultHeading>{copy.result.developTitle}</ResultHeading>
            <NumberedAdvice
              items={outcome.result.developmentPriorities.map((item) => ({
                text: item,
              }))}
            />
          </div>
          <NextMove
            copy={copy.next}
            href="/solutions/career-consultation"
            alternativeHref="/tools/skills-gap"
          />
        </ResultBand>
      ) : null}
    </>
  );
}

function WorkCheckbox({
  label,
  work,
  chosen,
  onChange,
}: Readonly<{
  label: string;
  work: Work;
  chosen: readonly Work[];
  onChange: (next: Work[]) => void;
}>) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] pe-3 has-[:checked]:font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--color-primary)]">
      <input
        type="checkbox"
        checked={chosen.includes(work)}
        onChange={(event) =>
          onChange(
            event.target.checked
              ? [...chosen, work]
              : chosen.filter((item) => item !== work)
          )
        }
        className="h-5 w-5 accent-[var(--color-primary)] focus:outline-none"
      />
      {label}
    </label>
  );
}
