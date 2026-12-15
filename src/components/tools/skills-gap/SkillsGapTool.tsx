"use client";

import { useState } from "react";

import { requestTool, type ToolSharedCopy } from "@/components/tools/shared/copy";
import {
  ChoiceField,
  SelectField,
  TextField,
} from "@/components/tools/shared/fields";
import {
  NextMove,
  ResultBand,
  ResultHeading,
} from "@/components/tools/shared/ResultBand";
import { ToolForm, type FieldErrors } from "@/components/tools/shared/ToolForm";
import { Link } from "@/i18n/navigation";
import type messages from "@/messages/en/skills-gap.json";
import type { Locale } from "@/types/common";
import type {
  SkillsGapEvidenceLevel,
  SkillsGapResult,
  SkillsGapSkill,
  SkillsGapSkillResult,
  SkillsGapTargetRole,
  SkillsGapTimeline,
} from "@/types/skills-gap";

export type SkillsByRole = Record<SkillsGapTargetRole, SkillsGapSkill[]>;

type SkillsGapCopy = (typeof messages)["SkillsGapAssessment"];

interface SkillsGapToolProps {
  locale: Locale;
  copy: SkillsGapCopy;
  shared: ToolSharedCopy;
  skillsByRole: SkillsByRole;
}

/** The route needs text here, but the score does not read it. */
const notAsked = "-";

/** Weakest to strongest. The position is the score in lib/skills-gap. */
const evidenceKeys = [
  "none",
  "basic",
  "academic",
  "project",
  "professional",
] as const satisfies readonly SkillsGapEvidenceLevel[];

const weeksInPlan: Record<SkillsGapTimeline, number> = {
  "four-weeks": 4,
  "eight-weeks": 8,
  "twelve-weeks": 12,
  "six-months": 26,
};

interface Outcome {
  role: SkillsGapTargetRole;
  result: SkillsGapResult;
  hours: number;
  timeline: SkillsGapTimeline;
}

export function SkillsGapTool({
  locale,
  copy,
  shared,
  skillsByRole,
}: Readonly<SkillsGapToolProps>) {
  const [role, setRole] = useState<SkillsGapTargetRole | null>(null);
  const [levels, setLevels] = useState<
    Partial<Record<SkillsGapSkill, SkillsGapEvidenceLevel>>
  >({});
  const [hours, setHours] = useState("6");
  const [timeline, setTimeline] = useState<SkillsGapTimeline>("twelve-weeks");
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  async function analyze() {
    if (!role) {
      return;
    }

    const weeklyHours = Number(hours);
    const data = await requestTool<{ result: SkillsGapResult }>(
      "/api/tools/skills-gap",
      {
        locale,
        answers: {
          targetRole: role,
          currentSkills: skillsByRole[role].map((skill) => ({
            skill,
            level: levels[skill] ?? "none",
          })),
          weeklyHours,
          timeline,
          additionalSkills: "",
          strongestProject: notAsked,
          currentExperience: notAsked,
          developmentGoal: notAsked,
        },
      }
    );
    setOutcome({ role, result: data.result, hours: weeklyHours, timeline });
  }

  return (
    <>
      <ToolForm
        copy={shared.form}
        submitLabel={copy.form.submit}
        busyLabel={copy.form.busy}
        errorMessage={shared.form.failed}
        onSubmit={analyze}
        steps={[
          {
            title: copy.form.roleTitle,
            validate: (): FieldErrors =>
              role ? {} : { "gap-role": copy.form.roleError },
            render: (errors) => (
              <ChoiceField
                id="gap-role"
                type="radio"
                hideLabel
                label={copy.form.roleTitle}
                values={role ? [role] : []}
                onChange={([next]) => setRole(next)}
                options={copy.roles}
                error={errors["gap-role"]}
              />
            ),
          },
          {
            title: copy.form.skillsTitle,
            description: copy.form.skillsHelp,
            render: () => (
              <div className="space-y-3">
                {(role ? skillsByRole[role] : []).map((skill) => (
                  <SkillSelect
                    key={skill}
                    id={`gap-${skill}`}
                    label={copy.skills[skill]}
                    value={levels[skill] ?? "none"}
                    options={copy.evidence}
                    onChange={(level) =>
                      setLevels((current) => ({ ...current, [skill]: level }))
                    }
                  />
                ))}
              </div>
            ),
          },
          {
            title: copy.form.planTitle,
            validate: (): FieldErrors => {
              const value = Number(hours);

              return Number.isInteger(value) && value >= 1 && value <= 40
                ? {}
                : { "gap-hours": copy.form.hoursError };
            },
            render: (errors) => (
              <>
                <TextField
                  id="gap-hours"
                  label={copy.form.hours}
                  hint={copy.form.hoursHint}
                  inputMode="numeric"
                  maxLength={2}
                  value={hours}
                  onChange={setHours}
                  error={errors["gap-hours"]}
                />
                <SelectField
                  id="gap-timeline"
                  label={copy.form.timeline}
                  value={timeline}
                  onChange={setTimeline}
                  options={copy.timelines}
                />
              </>
            ),
          },
        ]}
      />

      {outcome ? (
        <SkillsGapResultView {...outcome} copy={copy} shared={shared} />
      ) : null}
    </>
  );
}

function SkillSelect({
  id,
  label,
  value,
  options,
  onChange,
}: Readonly<{
  id: string;
  label: string;
  value: SkillsGapEvidenceLevel;
  options: Readonly<Record<SkillsGapEvidenceLevel, string>>;
  onChange: (value: SkillsGapEvidenceLevel) => void;
}>) {
  return (
    <div className="grid items-center gap-x-4 gap-y-1 sm:grid-cols-[1fr_1.15fr]">
      <label htmlFor={id} className="font-medium text-[var(--text-primary)]">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) =>
          onChange(event.target.value as SkillsGapEvidenceLevel)
        }
        className="min-h-11 w-full rounded-[var(--radius-md)] border border-[#8a94a3] bg-white px-3 text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
      >
        {evidenceKeys.map((key) => (
          <option key={key} value={key}>
            {options[key]}
          </option>
        ))}
      </select>
    </div>
  );
}

function SkillsGapResultView({
  role,
  result,
  hours,
  timeline,
  copy,
  shared,
}: Readonly<Outcome & { copy: SkillsGapCopy; shared: ToolSharedCopy }>) {
  const skills = [
    ...result.priorityGaps,
    ...result.developingSkills,
    ...result.strengths,
  ].sort((first, second) => second.gapScore - first.gapScore);
  const gaps = result.priorityGaps.slice(0, 3).map(({ skill }) => copy.skills[skill]);
  const firstFocus =
    gaps.length > 0
      ? copy.result.focusGaps.replace(
          "{skills}",
          gaps.join(copy.result.separator)
        )
      : copy.result.focusNone;

  return (
    <ResultBand
      resultKey={result}
      title={copy.result.title
        .replace("{score}", String(result.readinessPercentage))
        .replace("{role}", copy.roles[role])}
      description={copy.result.description}
    >
      <div>
        <ResultHeading>{copy.result.skillsTitle}</ResultHeading>
        <ul className="mt-5 divide-y divide-[#1b1304]/20 border-y border-[#1b1304]/20">
          {skills.map((skill) => (
            <SkillRow key={skill.skill} skill={skill} copy={copy} />
          ))}
        </ul>
      </div>

      <div>
        <ResultHeading>
          {copy.result.planTitle.replace(
            "{hours}",
            String(hours * weeksInPlan[timeline])
          )}
        </ResultHeading>
        <ol className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {copy.plan.map((stage, index) => (
            <li
              key={stage.title}
              className="border-t-4 border-[var(--color-primary)] pt-4"
            >
              <p className="text-[var(--gray-700)]">
                {copy.ranges[timeline][index]}
              </p>
              <p className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                {stage.title}
              </p>
              <p className="mt-2 max-w-[52ch] leading-7 text-[var(--gray-700)]">
                {index === 0 ? `${firstFocus} ${stage.text}` : stage.text}
              </p>
            </li>
          ))}
        </ol>
        {result.relatedPathSlug ? (
          <Link
            href={`/career-paths/${result.relatedPathSlug}`}
            className="mt-6 inline-flex min-h-11 items-center rounded-[var(--radius-xs)] font-semibold text-[var(--color-primary)] underline decoration-current/30 underline-offset-[6px] hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          >
            {shared.directions.readPath}
          </Link>
        ) : null}
      </div>

      <NextMove
        copy={copy.next}
        href="/solutions/career-roadmap"
        alternativeHref="/tools/interview-coach"
      />
    </ResultBand>
  );
}

/** Four rungs: filled ones are the evidence the visitor already has. */
function SkillRow({
  skill,
  copy,
}: Readonly<{ skill: SkillsGapSkillResult; copy: SkillsGapCopy }>) {
  return (
    <li className="grid items-center gap-x-8 gap-y-2 py-4 sm:grid-cols-[1.1fr_1.3fr_1fr]">
      <p className="text-lg font-bold text-[var(--text-primary)]">
        {copy.skills[skill.skill]}
        <span className="block text-base font-normal text-[var(--gray-700)]">
          {copy.result.weight.replace("{weight}", String(skill.requiredWeight))}
        </span>
      </p>
      <div>
        <span aria-hidden="true" className="flex items-end gap-1.5">
          {[1, 2, 3, 4].map((rung) => (
            <span
              key={rung}
              style={{ height: `${rung * 6}px` }}
              className={
                rung <= skill.currentScore
                  ? "flex-1 rounded-sm bg-[var(--color-primary)]"
                  : "flex-1 rounded-sm bg-[#1b1304]/15"
              }
            />
          ))}
        </span>
        <p className="mt-1.5 text-[var(--gray-700)]">
          {copy.evidence[evidenceKeys[skill.currentScore]]}
        </p>
      </div>
      <p className="font-semibold text-[var(--text-primary)]">
        {copy.result.status[skill.status]}
      </p>
    </li>
  );
}
