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
import {
  ScoreBreakdown,
  WordList,
} from "@/components/tools/shared/ScoreBreakdown";
import { ToolForm, type FieldErrors } from "@/components/tools/shared/ToolForm";
import type messages from "@/messages/en/ats-scanner.json";
import type { AtsKeywordResult, AtsScannerResult } from "@/types/ats-scanner";
import type { Locale } from "@/types/common";

interface AtsScannerToolProps {
  locale: Locale;
  copy: (typeof messages)["AtsScanner"];
  shared: ToolSharedCopy;
}

const minimumAdvertLength = 150;

/** The scoring code counts at most this many matched words. */
const matchedWordLimit = 25;

const partIds = ["keywords", "formatting", "evidence", "readability"] as const;
const weights = { keywords: 45, formatting: 20, evidence: 20, readability: 15 };

export function AtsScannerTool({
  locale,
  copy,
  shared,
}: Readonly<AtsScannerToolProps>) {
  const [cvText, setCvText] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [level, setLevel] = useState<ExperienceLevel>("graduate");
  const [result, setResult] = useState<AtsScannerResult | null>(null);

  async function scan() {
    const data = await requestTool<{ result: AtsScannerResult }>(
      "/api/ats-scanner",
      {
        locale,
        answers: {
          cvText: withoutFullStops(cvText),
          jobDescription: withoutFullStops(jobDescription),
          targetRole: targetRole.trim(),
          experienceLevel: level,
        },
      }
    );
    setResult(data.result);
  }

  return (
    <>
      <ToolForm
        copy={shared.form}
        submitLabel={copy.form.submit}
        busyLabel={copy.form.busy}
        errorMessage={shared.form.failed}
        onSubmit={scan}
        steps={[
          {
            title: copy.form.cvTitle,
            validate: (): FieldErrors =>
              cvText.trim().length < minimumCvLength
                ? { "ats-cv": shared.cv.tooShort }
                : {},
            render: (errors) => (
              <CvTextField
                id="ats-cv"
                copy={shared.cv}
                value={cvText}
                onChange={setCvText}
                error={errors["ats-cv"]}
              />
            ),
          },
          {
            title: copy.form.advertTitle,
            validate: () => {
              const errors: FieldErrors = {};

              if (targetRole.trim().length < 2) {
                errors["ats-role"] = copy.form.roleError;
              }
              if (jobDescription.trim().length < minimumAdvertLength) {
                errors["ats-advert"] = copy.form.advertError;
              }

              return errors;
            },
            render: (errors) => (
              <>
                <TextField
                  id="ats-role"
                  label={copy.form.role}
                  placeholder={copy.form.rolePlaceholder}
                  value={targetRole}
                  maxLength={200}
                  onChange={setTargetRole}
                  error={errors["ats-role"]}
                />
                <TextField
                  id="ats-advert"
                  label={copy.form.advert}
                  hint={copy.form.advertHint}
                  rows={6}
                  maxLength={20000}
                  value={jobDescription}
                  onChange={setJobDescription}
                  error={errors["ats-advert"]}
                />
                <SelectField
                  id="ats-level"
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

      {result ? (
        <AtsScannerResultView result={result} copy={copy} shared={shared} />
      ) : null}
    </>
  );
}

function AtsScannerResultView({
  result,
  copy,
  shared,
}: Readonly<{
  result: AtsScannerResult;
  copy: AtsScannerToolProps["copy"];
  shared: ToolSharedCopy;
}>) {
  const scores = {
    keywords: result.keywordMatchScore,
    formatting: result.formattingScore,
    evidence: result.evidenceScore,
    readability: result.readabilityScore,
  };
  const points = sharePoints(
    result.overallScore,
    partIds.map((id) => ({ score: scores[id], weight: weights[id] }))
  );
  const parts = partIds.map((id, index) => ({
    id,
    label: copy.parts[id].label,
    points: points[index],
    weight: weights[id],
    note: copy.parts[id].note,
  }));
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

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <WordList
          marked
          title={copy.result.missingTitle}
          description={copy.result.missingDescription}
          words={result.missingKeywords.map(describeWord)}
          empty={copy.result.missingEmpty}
        />
        <div>
          <WordList
            title={copy.result.matchedTitle}
            words={result.matchedKeywords.map((item) => item.keyword)}
            empty={copy.result.matchedEmpty}
          />
          {result.matchedKeywords.length >= matchedWordLimit ? (
            <p className="mt-4 max-w-[62ch] leading-7 text-[var(--gray-700)]">
              {copy.result.longAdvert}
            </p>
          ) : null}
        </div>
      </div>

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

      <NextMove
        copy={copy.next}
        href="/solutions/cv-writing"
        alternativeHref="/tools/cover-letter"
      />
    </ResultBand>
  );
}

/** "sql ×3" when the advert repeats the word. */
function describeWord({ keyword, jobCount }: AtsKeywordResult) {
  return jobCount > 1 ? `${keyword} ×${jobCount}` : keyword;
}
