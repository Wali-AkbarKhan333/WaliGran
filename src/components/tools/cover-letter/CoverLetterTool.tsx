"use client";

import { Check, Copy } from "lucide-react";
import { useMemo, useState } from "react";

import {
  countWords,
  requestTool,
  type ExperienceLevel,
  type ToolSharedCopy,
} from "@/components/tools/shared/copy";
import { SelectField, TextField } from "@/components/tools/shared/fields";
import {
  NextMove,
  NumberedAdvice,
  ResultBand,
  ResultHeading,
} from "@/components/tools/shared/ResultBand";
import { WordList } from "@/components/tools/shared/ScoreBreakdown";
import { ToolForm, type FieldErrors } from "@/components/tools/shared/ToolForm";
import { Button } from "@/components/ui/Button";
import type messages from "@/messages/en/cover-letter.json";
import type { Locale } from "@/types/common";
import type { CoverLetterResult, CoverLetterTone } from "@/types/cover-letter";

interface CoverLetterToolProps {
  locale: Locale;
  copy: (typeof messages)["CoverLetterBuilder"];
  shared: ToolSharedCopy;
}

const minimumSentence = 20;

const initialText = {
  applicantName: "",
  targetRole: "",
  companyName: "",
  professionalSummary: "",
  keySkills: "",
  achievements: "",
  motivation: "",
};

type TextKey = keyof typeof initialText;

export function CoverLetterTool({
  locale,
  copy,
  shared,
}: Readonly<CoverLetterToolProps>) {
  const [text, setText] = useState(initialText);
  const [tone, setTone] = useState<CoverLetterTone>("professional");
  const [level, setLevel] = useState<ExperienceLevel>("graduate");
  const [advertWords, setAdvertWords] = useState("");
  const [draft, setDraft] = useState<{ id: number; letter: string } | null>(
    null
  );

  async function generate() {
    const data = await requestTool<{ result: CoverLetterResult }>(
      "/api/tools/cover-letter",
      {
        locale,
        /*
         * The advert words stay in the browser, where they are compared
         * with the draft as the person edits it.
         */
        answers: {
          ...text,
          tone,
          experienceLevel: level,
          jobDescription: "",
        },
      }
    );
    setDraft({ id: Date.now(), letter: data.result.completeLetter });
  }

  function validate(
    keys: readonly TextKey[],
    minimum: number,
    message: string
  ): FieldErrors {
    return Object.fromEntries(
      keys
        .filter((key) => text[key].trim().length < minimum)
        .map((key) => [`letter-${key}`, message])
    );
  }

  const field = (
    key: TextKey,
    errors: FieldErrors,
    rows?: number,
    autoComplete?: string
  ) => (
    <TextField
      id={`letter-${key}`}
      label={copy.fields[key].label}
      placeholder={copy.fields[key].placeholder}
      rows={rows}
      maxLength={rows ? 3000 : 150}
      autoComplete={autoComplete}
      value={text[key]}
      onChange={(value) => setText((current) => ({ ...current, [key]: value }))}
      error={errors[`letter-${key}`]}
    />
  );

  return (
    <>
      <ToolForm
        copy={shared.form}
        submitLabel={copy.form.submit}
        busyLabel={copy.form.busy}
        errorMessage={shared.form.failed}
        onSubmit={generate}
        steps={[
          {
            title: copy.form.jobTitle,
            validate: () =>
              validate(
                ["applicantName", "targetRole", "companyName"],
                2,
                copy.form.requiredError
              ),
            render: (errors) => (
              <>
                {field("applicantName", errors, undefined, "name")}
                {field("targetRole", errors)}
                {field("companyName", errors)}
                <div className="grid gap-5 sm:grid-cols-2">
                  <SelectField
                    id="letter-level"
                    label={shared.levelLabel}
                    value={level}
                    onChange={setLevel}
                    options={shared.levels}
                  />
                  <SelectField
                    id="letter-tone"
                    label={copy.form.tone}
                    value={tone}
                    onChange={setTone}
                    options={copy.tones}
                  />
                </div>
              </>
            ),
          },
          {
            title: copy.form.backgroundTitle,
            description: copy.form.sentenceHelp,
            validate: () =>
              validate(
                ["professionalSummary", "keySkills"],
                minimumSentence,
                copy.form.detailError
              ),
            render: (errors) => (
              <>
                {field("professionalSummary", errors, 3)}
                {field("keySkills", errors, 3)}
              </>
            ),
          },
          {
            title: copy.form.reasonTitle,
            description: copy.form.sentenceHelp,
            validate: () =>
              validate(
                ["achievements", "motivation"],
                minimumSentence,
                copy.form.detailError
              ),
            render: (errors) => (
              <>
                {field("achievements", errors, 3)}
                {field("motivation", errors, 3)}
                <TextField
                  id="letter-advert-words"
                  label={`${copy.form.advertWords} (${shared.form.optional})`}
                  placeholder={copy.form.advertWordsPlaceholder}
                  hint={copy.form.advertWordsHint}
                  maxLength={500}
                  value={advertWords}
                  onChange={setAdvertWords}
                />
              </>
            ),
          },
        ]}
      />

      {draft ? (
        <LetterResult
          key={draft.id}
          initialLetter={draft.letter}
          advertWords={advertWords}
          copy={copy}
        />
      ) : null}
    </>
  );
}

/** Whole terms only: "R" is not in "for". Arabic terms may carry a prefix. */
function mentions(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  return new RegExp(
    `(?<![\\p{L}\\p{N}])و?(?:ال|بال|لل)?${escaped}(?![\\p{L}\\p{N}])`,
    "iu"
  ).test(text);
}

function LetterResult({
  initialLetter,
  advertWords,
  copy,
}: Readonly<{
  initialLetter: string;
  advertWords: string;
  copy: CoverLetterToolProps["copy"];
}>) {
  const [letter, setLetter] = useState(initialLetter);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  const terms = useMemo(
    () =>
      Array.from(
        new Set(
          advertWords
            .split(/[,،;؛\n]/)
            .map((term) => term.trim())
            .filter(Boolean)
        )
      ),
    [advertWords]
  );
  const missing = terms.filter((term) => !mentions(letter, term));

  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(letter);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <ResultBand
      resultKey={initialLetter}
      title={copy.result.title}
      description={copy.result.description}
    >
      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          <label
            htmlFor="letter-draft"
            className="text-2xl font-bold text-[var(--text-primary)]"
          >
            {copy.result.letter}
          </label>
          <textarea
            id="letter-draft"
            dir="auto"
            rows={22}
            value={letter}
            onChange={(event) => {
              setLetter(event.target.value);
              setCopyState("idle");
            }}
            className="mt-4 block w-full rounded-[var(--radius-lg)] border border-[#8a94a3] bg-white p-5 text-lg leading-8 text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:p-8"
          />
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button
              size="lg"
              onClick={copyLetter}
              leadingIcon={
                copyState === "copied" ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Copy className="h-5 w-5" />
                )
              }
            >
              {copyState === "copied" ? copy.result.copied : copy.result.copy}
            </Button>
            <p>
              {countWords(letter)} {copy.result.words}
            </p>
            <p role="status" className="text-red-700">
              {copyState === "failed" ? copy.result.copyFailed : ""}
            </p>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <ResultHeading>{copy.result.checksTitle}</ResultHeading>
            <NumberedAdvice
              items={copy.result.checks.map((check) => ({ text: check }))}
            />
          </div>
          {terms.length > 0 ? (
            <WordList
              marked
              title={copy.result.missingTitle}
              words={missing}
              empty={copy.result.missingEmpty}
            />
          ) : null}
        </div>
      </div>

      <NextMove
        copy={copy.next}
        href="/solutions/cover-letter-writing"
        alternativeHref="/tools/cv-analyzer"
      />
    </ResultBand>
  );
}
