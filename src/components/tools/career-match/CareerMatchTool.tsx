"use client";

import { useState } from "react";

import { requestTool, type ToolSharedCopy } from "@/components/tools/shared/copy";
import { DirectionList } from "@/components/tools/shared/DirectionList";
import { ChoiceField, TextField } from "@/components/tools/shared/fields";
import {
  NextMove,
  NumberedAdvice,
  ResultBand,
  ResultHeading,
} from "@/components/tools/shared/ResultBand";
import { ToolForm, type FieldErrors } from "@/components/tools/shared/ToolForm";
import type messages from "@/messages/en/career-match.json";
import type {
  CareerMatchDirection,
  CareerMatchEnvironment,
  CareerMatchPreference,
  CareerMatchResult,
  CareerMatchSkill,
} from "@/types/career-match";
import type { Locale } from "@/types/common";

interface CareerMatchToolProps {
  locale: Locale;
  copy: (typeof messages)["CareerMatchAssessment"];
  shared: ToolSharedCopy;
}

type Answer =
  | CareerMatchPreference
  | CareerMatchSkill
  | CareerMatchEnvironment;

/** The route needs text here, but a dash adds nothing to the score. */
const notAsked = "-";

/** Which answers feed each direction in lib/career-match, to explain results. */
const sources: Record<CareerMatchDirection, readonly Answer[]> = {
  "software-engineering": [
    "build-technology",
    "protect-systems",
    "programming",
    "security-awareness",
    "independent-focus",
    "fast-changing",
  ],
  "data-analytics": [
    "analyze-information",
    "data-analysis",
    "independent-focus",
    "research-oriented",
  ],
  cybersecurity: [
    "protect-systems",
    "build-technology",
    "security-awareness",
    "programming",
    "structured-process",
    "research-oriented",
  ],
  "project-management": [
    "organize-delivery",
    "improve-business",
    "planning",
    "business-thinking",
    "communication",
    "team-collaboration",
    "structured-process",
  ],
  "business-analysis": [
    "improve-business",
    "analyze-information",
    "organize-delivery",
    "communicate-creatively",
    "business-thinking",
    "data-analysis",
    "planning",
    "client-facing",
    "team-collaboration",
  ],
  "digital-marketing": [
    "communicate-creatively",
    "communication",
    "fast-changing",
    "client-facing",
  ],
};

export function CareerMatchTool({
  locale,
  copy,
  shared,
}: Readonly<CareerMatchToolProps>) {
  const [interests, setInterests] = useState<CareerMatchPreference[]>([]);
  const [skills, setSkills] = useState<CareerMatchSkill[]>([]);
  const [environments, setEnvironments] = useState<CareerMatchEnvironment[]>(
    []
  );
  const [example, setExample] = useState("");
  const [outcome, setOutcome] = useState<{
    result: CareerMatchResult;
    reasons: Record<string, string[]>;
  } | null>(null);

  async function match() {
    const data = await requestTool<{ result: CareerMatchResult }>(
      "/api/tools/career-match",
      {
        locale,
        answers: {
          interests,
          skills,
          environments,
          preferredTasks: example.trim() || notAsked,
          strongestAchievement: notAsked,
          careerConcern: notAsked,
        },
      }
    );
    const labels: Record<Answer, string> = {
      ...copy.interests,
      ...copy.skills,
      ...copy.environments,
    };
    const chosen: Answer[] = [...interests, ...skills, ...environments];

    setOutcome({
      result: data.result,
      reasons: Object.fromEntries(
        data.result.matches.map(({ id }) => [
          id,
          chosen
            .filter((answer) => sources[id].includes(answer))
            .map((answer) => labels[answer]),
        ])
      ),
    });
  }

  const needsChoice = (id: string, count: number): FieldErrors =>
    count === 0 ? { [id]: shared.form.chooseOne } : {};

  return (
    <>
      <ToolForm
        copy={shared.form}
        submitLabel={copy.form.submit}
        busyLabel={copy.form.busy}
        errorMessage={shared.form.failed}
        onSubmit={match}
        steps={[
          {
            title: copy.form.interestsTitle,
            description: copy.form.interestsHelp,
            validate: () => needsChoice("match-interests", interests.length),
            render: (errors) => (
              <ChoiceField
                id="match-interests"
                type="checkbox"
                hideLabel
                label={copy.form.interestsTitle}
                values={interests}
                onChange={setInterests}
                options={copy.interests}
                error={errors["match-interests"]}
              />
            ),
          },
          {
            title: copy.form.skillsTitle,
            description: copy.form.skillsHelp,
            validate: () => needsChoice("match-skills", skills.length),
            render: (errors) => (
              <ChoiceField
                id="match-skills"
                type="checkbox"
                hideLabel
                label={copy.form.skillsTitle}
                values={skills}
                onChange={setSkills}
                options={copy.skills}
                error={errors["match-skills"]}
              />
            ),
          },
          {
            title: copy.form.environmentsTitle,
            validate: () =>
              needsChoice("match-environments", environments.length),
            render: (errors) => (
              <>
                <ChoiceField
                  id="match-environments"
                  type="checkbox"
                  hideLabel
                  label={copy.form.environmentsTitle}
                  values={environments}
                  onChange={setEnvironments}
                  options={copy.environments}
                  error={errors["match-environments"]}
                />
                <TextField
                  id="match-example"
                  label={`${copy.form.example} (${shared.form.optional})`}
                  placeholder={copy.form.examplePlaceholder}
                  rows={2}
                  maxLength={1000}
                  value={example}
                  onChange={setExample}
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
            outcome.result.matches[0].title
          )}
          description={copy.result.description}
        >
          <DirectionList
            copy={shared.directions}
            directions={outcome.result.matches}
            reasons={outcome.reasons}
          />
          <div>
            <ResultHeading>{copy.result.testTitle}</ResultHeading>
            <NumberedAdvice
              items={copy.result.tests.map((text) => ({ text }))}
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
