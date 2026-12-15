"use client";

import { useEffect, useRef, useState } from "react";

import {
  countWords,
  requestTool,
  type ToolSharedCopy,
} from "@/components/tools/shared/copy";
import { ChoiceField, TextField } from "@/components/tools/shared/fields";
import {
  NextMove,
  NumberedAdvice,
  ResultBand,
  ResultHeading,
} from "@/components/tools/shared/ResultBand";
import { ToolForm, type FieldErrors } from "@/components/tools/shared/ToolForm";
import { Button } from "@/components/ui/Button";
import type messages from "@/messages/en/interview-coach.json";
import type { Locale } from "@/types/common";
import type {
  InterviewCoachAnswerRecord,
  InterviewCoachEvaluation,
  InterviewCoachQuestion,
  InterviewCoachQuestionType,
  InterviewCoachSessionResult,
} from "@/types/interview-coach";

type CoachCopy = (typeof messages)["InterviewCoach"];

interface InterviewCoachToolProps {
  locale: Locale;
  copy: CoachCopy;
  shared: ToolSharedCopy;
}

const minimumAnswerLength = 120;

/** Required by the route but not used to choose questions, so not asked. */
const unusedBackground = "Not asked: questions do not depend on background.";

const questionCounts = { "3": "3", "5": "5", "7": "7" } as const;
type QuestionCount = keyof typeof questionCounts;

const evaluateUrl = "/api/tools/interview-coach/evaluate";

export function InterviewCoachTool({
  locale,
  copy,
  shared,
}: Readonly<InterviewCoachToolProps>) {
  const [role, setRole] = useState("");
  const [industry, setIndustry] = useState("");
  const [focus, setFocus] = useState<InterviewCoachQuestionType[]>([
    "behavioral",
    "motivation",
  ]);
  const [count, setCount] = useState<QuestionCount>("3");
  const [questions, setQuestions] = useState<InterviewCoachQuestion[]>([]);
  const [records, setRecords] = useState<InterviewCoachAnswerRecord[]>([]);
  const [summary, setSummary] = useState<InterviewCoachSessionResult | null>(
    null
  );

  async function start() {
    const data = await requestTool<{ questions: InterviewCoachQuestion[] }>(
      "/api/tools/interview-coach/questions",
      {
        locale,
        answers: {
          targetRole: role.trim(),
          industry: industry.trim(),
          focusAreas: focus,
          questionCount: Number(count),
          experienceLevel: "graduate",
          jobDescription: "",
          backgroundSummary: unusedBackground,
        },
      }
    );
    setSummary(null);
    setRecords([]);
    setQuestions(data.questions);
  }

  async function saveRecord(record: InterviewCoachAnswerRecord) {
    const nextRecords = [...records, record];

    if (nextRecords.length < questions.length) {
      setRecords(nextRecords);
      return;
    }

    const data = await requestTool<{ result: InterviewCoachSessionResult }>(
      evaluateUrl,
      { locale, records: nextRecords },
      "PUT"
    );
    setSummary(data.result);
    setRecords([]);
    setQuestions([]);
  }

  const question = questions[records.length];

  return (
    <>
      {question ? (
        <AnswerStep
          key={question.id}
          locale={locale}
          copy={copy}
          shared={shared}
          question={question}
          number={records.length + 1}
          total={questions.length}
          onDone={saveRecord}
        />
      ) : (
        <ToolForm
          copy={shared.form}
          submitLabel={copy.form.submit}
          busyLabel={copy.form.busy}
          errorMessage={shared.form.failed}
          onSubmit={start}
          steps={[
            {
              title: copy.form.title,
              validate: () => {
                const errors: FieldErrors = {};

                if (role.trim().length < 2) {
                  errors["coach-role"] = copy.form.roleError;
                }
                if (focus.length === 0) {
                  errors["coach-focus"] = shared.form.chooseOne;
                }

                return errors;
              },
              render: (errors) => (
                <>
                  <TextField
                    id="coach-role"
                    label={copy.form.role}
                    placeholder={copy.form.rolePlaceholder}
                    maxLength={200}
                    value={role}
                    onChange={setRole}
                    error={errors["coach-role"]}
                  />
                  <TextField
                    id="coach-industry"
                    label={`${copy.form.industry} (${shared.form.optional})`}
                    placeholder={copy.form.industryPlaceholder}
                    maxLength={200}
                    value={industry}
                    onChange={setIndustry}
                  />
                  <ChoiceField
                    id="coach-focus"
                    type="checkbox"
                    label={copy.form.focus}
                    className="sm:grid-cols-2"
                    values={focus}
                    onChange={setFocus}
                    options={copy.focus}
                    error={errors["coach-focus"]}
                  />
                  <ChoiceField
                    id="coach-count"
                    type="radio"
                    label={copy.form.count}
                    hint={copy.form.countHint}
                    className="grid-cols-3"
                    values={[count]}
                    onChange={([next]) => setCount(next)}
                    options={questionCounts}
                  />
                </>
              ),
            },
          ]}
        />
      )}

      {summary ? <Summary summary={summary} copy={copy} /> : null}
    </>
  );
}

interface AnswerStepProps {
  locale: Locale;
  copy: CoachCopy;
  shared: ToolSharedCopy;
  question: InterviewCoachQuestion;
  number: number;
  total: number;
  onDone: (record: InterviewCoachAnswerRecord) => Promise<void>;
}

function AnswerStep({
  locale,
  copy,
  shared,
  question,
  number,
  total,
  onDone,
}: Readonly<AnswerStepProps>) {
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [evaluation, setEvaluation] = useState<InterviewCoachEvaluation | null>(
    null
  );
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: "center" });
  }, [evaluation]);

  async function run(task: () => Promise<void>) {
    setError("");
    setIsBusy(true);

    try {
      await task();
    } catch {
      setError(shared.form.failed);
    } finally {
      setIsBusy(false);
    }
  }

  function review(event: React.FormEvent) {
    event.preventDefault();

    if (answer.trim().length < minimumAnswerLength) {
      setError(copy.session.answerError);
      document.getElementById("coach-answer")?.focus();
      return;
    }

    void run(async () => {
      const data = await requestTool<{ evaluation: InterviewCoachEvaluation }>(
        evaluateUrl,
        { locale, question, answer }
      );
      setEvaluation(data.evaluation);
    });
  }

  const progress = (
    <p className="text-[var(--text-secondary)]">
      {copy.session.question} {number} {shared.form.of} {total}
    </p>
  );
  const headingClass =
    "mt-1 text-2xl font-bold leading-snug text-[var(--text-primary)] focus:outline-none";

  if (evaluation) {
    const rows = [
      ["structure", evaluation.structureScore],
      ["evidence", evaluation.evidenceScore],
      ["relevance", evaluation.relevanceScore],
      ["clarity", evaluation.clarityScore],
      ["length", evaluation.lengthScore],
    ] as const;

    return (
      <div>
        {progress}
        <h2 ref={headingRef} tabIndex={-1} className={headingClass}>
          {copy.feedback.title.replace(
            "{score}",
            String(evaluation.overallScore)
          )}
        </h2>

        <ul className="mt-5 space-y-3">
          {rows.map(([key, score]) => (
            <li key={key}>
              <p className="flex justify-between gap-4">
                <span>{copy.feedback.parts[key]}</span>
                <strong className="tabular-nums">{score}%</strong>
              </p>
              <span
                aria-hidden="true"
                className="mt-1 block h-2 overflow-hidden rounded-full bg-[var(--gray-200)]"
              >
                <span
                  className="block h-full bg-[var(--color-primary)]"
                  style={{ width: `${score}%` }}
                />
              </span>
            </li>
          ))}
        </ul>

        {evaluation.improvements.length > 0 ? (
          <div className="mt-6 rounded-[var(--radius-lg)] bg-[#ffdc94] p-5 text-[#1b1304]">
            <h3 className="font-bold">{copy.feedback.improve}</h3>
            <ul className="mt-2 list-disc space-y-1.5 ps-5 leading-7">
              {evaluation.improvements.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {error ? (
          <p role="alert" className="mt-4 font-medium text-red-700">
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="lg"
            className="border-[var(--gray-300)]"
            disabled={isBusy}
            onClick={() => setEvaluation(null)}
          >
            {copy.session.rewrite}
          </Button>
          <Button
            size="lg"
            className="flex-1"
            isLoading={isBusy}
            onClick={() =>
              void run(() => onDone({ question, answer, evaluation }))
            }
          >
            {number === total ? copy.session.finish : copy.session.next}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={review} noValidate>
      {progress}
      <h2 ref={headingRef} tabIndex={-1} className={headingClass}>
        {question.question}
      </h2>

      <details className="mt-3">
        <summary className="flex min-h-11 cursor-pointer items-center rounded-[var(--radius-xs)] font-semibold text-[var(--color-primary)] underline decoration-current/30 underline-offset-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
          {copy.session.cover}
        </summary>
        <ul className="list-disc space-y-1.5 pb-2 ps-5 leading-7">
          {question.guidance.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>

      <div className="mt-3">
        <TextField
          id="coach-answer"
          label={copy.session.answer}
          rows={9}
          maxLength={12000}
          value={answer}
          onChange={setAnswer}
          hint={`${countWords(answer)} ${copy.session.wordsHint}`}
          error={error}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        fullWidth
        className="mt-5"
        isLoading={isBusy}
        loadingText={copy.session.busy}
      >
        {copy.session.submit}
      </Button>
    </form>
  );
}

function Summary({
  summary,
  copy,
}: Readonly<{ summary: InterviewCoachSessionResult; copy: CoachCopy }>) {
  return (
    <ResultBand
      resultKey={summary}
      title={copy.summary.title.replace("{score}", String(summary.averageScore))}
      description={copy.summary.description
        .replace("{strongest}", summary.strongestArea)
        .replace("{priority}", summary.developmentPriority)}
    >
      <div>
        <ResultHeading>{copy.summary.answersTitle}</ResultHeading>
        <div className="mt-4 border-t border-[#1b1304]/20">
          {summary.completedAnswers.map((record) => (
            <details
              key={record.question.id}
              className="border-b border-[#1b1304]/20"
            >
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 rounded-[var(--radius-xs)] py-3 text-lg font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                {record.question.question}
                <span className="shrink-0 tabular-nums">
                  {record.evaluation.overallScore}
                </span>
              </summary>
              <p
                dir="auto"
                className="max-w-[68ch] whitespace-pre-wrap pb-5 leading-7 text-[var(--gray-700)]"
              >
                {record.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      <div>
        <ResultHeading>{copy.summary.practiceTitle}</ResultHeading>
        <NumberedAdvice
          items={copy.summary.practice.map((text) => ({ text }))}
        />
      </div>

      <NextMove
        copy={copy.next}
        href="/solutions/interview-preparation"
        alternativeHref="/resources/job-interview-preparation-guide"
      />
    </ResultBand>
  );
}
