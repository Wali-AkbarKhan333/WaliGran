"use client";

import { useState } from "react";

import {
  requestTool,
  sharePoints,
  withoutFullStops,
  type ExperienceLevel,
  type ToolSharedCopy,
} from "@/components/tools/shared/copy";
import {
  CvTextField,
  minimumCvLength,
} from "@/components/tools/shared/CvTextField";
import { SelectField, TextField } from "@/components/tools/shared/fields";
import {
  NextMove,
  NumberedAdvice,
  ResultBand,
  ResultHeading,
} from "@/components/tools/shared/ResultBand";
import { ScoreBreakdown } from "@/components/tools/shared/ScoreBreakdown";
import { ToolForm, type FieldErrors } from "@/components/tools/shared/ToolForm";
import type messages from "@/messages/en/cv-analyzer.json";
import type { Locale } from "@/types/common";
import type { CvAnalyzerResult } from "@/types/cv-analyzer";

interface CvAnalyzerToolProps {
  locale: Locale;
  copy: (typeof messages)["CvAnalyzer"];
  shared: ToolSharedCopy;
}

/** Matches the weights in lib/cv-analyzer: five parts at 15, length at 25. */
const partIds = [
  "structure",
  "clarity",
  "evidence",
  "relevance",
  "content",
] as const;
const partWeight = 15;
const lengthWeight = 25;

/** Word ranges lib/cv-analyzer treats as full marks. Shown to explain it. */
const expectedWords: Record<ExperienceLevel, readonly [number, number]> = {
  student: [150, 650],
  graduate: [200, 750],
  junior: [250, 850],
  "mid-level": [350, 1000],
  senior: [450, 1200],
};

export function CvAnalyzerTool({
  locale,
  copy,
  shared,
}: Readonly<CvAnalyzerToolProps>) {
  const [cvText, setCvText] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [level, setLevel] = useState<ExperienceLevel>("graduate");
  const [checked, setChecked] = useState<{
    result: CvAnalyzerResult;
    level: ExperienceLevel;
  } | null>(null);

  async function analyze() {
    const data = await requestTool<{ result: CvAnalyzerResult }>(
      "/api/cv-analyzer",
      {
        locale,
        answers: {
          cvText: withoutFullStops(cvText),
          targetRole: targetRole.trim(),
          jobDescription: "",
          experienceLevel: level,
        },
      }
    );
    setChecked({ result: data.result, level });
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
            title: copy.form.cvTitle,
            validate: (): FieldErrors =>
              cvText.trim().length < minimumCvLength
                ? { "cv-text": shared.cv.tooShort }
                : {},
            render: (errors) => (
              <CvTextField
                id="cv-text"
                copy={shared.cv}
                value={cvText}
                onChange={setCvText}
                error={errors["cv-text"]}
              />
            ),
          },
          {
            title: copy.form.targetTitle,
            validate: (): FieldErrors =>
              targetRole.trim().length < 2
                ? { "cv-role": copy.form.roleError }
                : {},
            render: (errors) => (
              <>
                <TextField
                  id="cv-role"
                  label={copy.form.role}
                  hint={copy.form.roleHint}
                  placeholder={copy.form.rolePlaceholder}
                  maxLength={200}
                  value={targetRole}
                  onChange={setTargetRole}
                  error={errors["cv-role"]}
                />
                <SelectField
                  id="cv-level"
                  label={shared.levelLabel}
                  hint={shared.levelHint}
                  value={level}
                  onChange={setLevel}
                  options={shared.levels}
                />
              </>
            ),
          },
        ]}
      />

      {checked ? (
        <CvAnalyzerResultView {...checked} copy={copy} shared={shared} />
      ) : null}
    </>
  );
}

function CvAnalyzerResultView({
  result,
  level,
  copy,
  shared,
}: Readonly<{
  result: CvAnalyzerResult;
  level: ExperienceLevel;
  copy: CvAnalyzerToolProps["copy"];
  shared: ToolSharedCopy;
}>) {
  const scoreOf = (id: string) =>
    result.sectionResults.find((section) => section.id === id)?.score ?? 0;
  const sectionPoints = partIds.reduce(
    (sum, id) => sum + (scoreOf(id) * partWeight) / 100,
    0
  );
  const lengthScore =
    ((result.overallScore - sectionPoints) / lengthWeight) * 100;
  const points = sharePoints(result.overallScore, [
    ...partIds.map((id) => ({ score: scoreOf(id), weight: partWeight })),
    {
      score: Math.min(100, Math.max(0, lengthScore)),
      weight: lengthWeight,
    },
  ]);
  const [fewest, most] = expectedWords[level];
  const lengthNote = copy.parts.length.note
    .replace("{words}", String(result.wordCount))
    .replace("{min}", String(fewest))
    .replace("{max}", String(most));

  const parts = [
    {
      id: "length" as const,
      label: copy.parts.length.label,
      points: points[partIds.length],
      weight: lengthWeight,
      note: lengthNote,
    },
    ...partIds.map((id, index) => ({
      id,
      label: copy.parts[id].label,
      points: points[index],
      weight: partWeight,
      note: copy.parts[id].note,
    })),
  ];
  const toFix = [...parts]
    .filter((part) => part.points < part.weight * 0.9)
    .sort((a, b) => b.weight - b.points - (a.weight - a.points))
    .slice(0, 3);

  return (
    <ResultBand
      resultKey={result}
      title={copy.result.title.replace("{score}", String(result.overallScore))}
      description={copy.result.description}
    >
      <ScoreBreakdown
        copy={shared.score}
        total={result.overallScore}
        parts={parts}
      />

      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        {toFix.length > 0 ? (
          <div>
            <ResultHeading>{shared.score.fixFirst}</ResultHeading>
            <NumberedAdvice
              items={toFix.map((part) => ({
                title: part.label,
                text: copy.parts[part.id].fix,
              }))}
            />
          </div>
        ) : null}

        <div>
          <ResultHeading>{copy.result.sectionsTitle}</ResultHeading>
          <ul className="mt-4 space-y-2 text-lg">
            {result.detectedSections.map((section) => (
              <li key={section}>
                {section}:{" "}
                <span className="font-semibold text-[#14532d]">
                  {copy.result.found}
                </span>
              </li>
            ))}
            {result.missingSections.map((section) => (
              <li key={section}>
                {section}:{" "}
                <span className="font-semibold text-[var(--color-accent-dark)]">
                  {copy.result.notFound}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <NextMove
        copy={copy.next}
        href="/solutions/cv-writing"
        alternativeHref="/tools/ats-scanner"
      />
    </ResultBand>
  );
}
