"use client";

import {
  CheckCircle2,
  FileText,
  LoaderCircle,
  Upload,
  X,
} from "lucide-react";
import {
  useId,
  useRef,
  useState,
} from "react";

import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type {
  DocumentExtractionResult,
} from "@/types/document-extraction";

export interface DocumentTextUploadTranslations {
  label: string;
  description: string;

  chooseFile: string;
  replaceFile: string;
  removeFile: string;

  extracting: string;
  extracted: string;

  supportedFiles: string;
  maximumSize: string;

  fileName: string;
  fileType: string;
  pageCount: string;
  wordCount: string;

  invalidType: string;
  tooLarge: string;
  extractionError: string;
}

interface DocumentTextUploadProps {
  translations:
    DocumentTextUploadTranslations;

  onTextExtracted: (
    text: string,
    result: DocumentExtractionResult
  ) => void;

  onClear?: () => void;
}

const maximumSize = 5 * 1024 * 1024;

const allowedExtensions = [
  ".pdf",
  ".docx",
  ".txt",
];

export function DocumentTextUpload({
  translations,
  onTextExtracted,
  onClear,
}: Readonly<DocumentTextUploadProps>) {
  const inputId = useId();

  const inputRef =
    useRef<HTMLInputElement>(null);

  const [result, setResult] =
    useState<DocumentExtractionResult | null>(
      null
    );

  const [error, setError] = useState("");

  const [isExtracting, setIsExtracting] =
    useState(false);

  async function handleFile(
    file: File
  ) {
    const extension =
      `.${file.name
        .split(".")
        .pop()
        ?.toLowerCase()}`;

    if (
      !allowedExtensions.includes(
        extension
      )
    ) {
      setError(translations.invalidType);
      resetInput();
      return;
    }

    if (file.size > maximumSize) {
      setError(translations.tooLarge);
      resetInput();
      return;
    }

    setError("");
    setIsExtracting(true);

    try {
      const formData = new FormData();

      formData.append("file", file);

      const response = await fetch(
        "/api/documents/extract",
        {
          method: "POST",
          body: formData,
        }
      );

      const data =
        (await response.json()) as {
          result?:
            DocumentExtractionResult;

          error?: string;
        };

      if (
        !response.ok ||
        !data.result
      ) {
        throw new Error(
          data.error ||
            translations.extractionError
        );
      }

      setResult(data.result);

      onTextExtracted(
        data.result.text,
        data.result
      );
    } catch (caughtError) {
      setResult(null);

      setError(
        caughtError instanceof Error
          ? caughtError.message
          : translations.extractionError
      );
    } finally {
      setIsExtracting(false);
    }
  }

  function clearFile() {
    setResult(null);
    setError("");
    resetInput();
    onClear?.();
  }

  function resetInput() {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border-color)] bg-[var(--background-section)] p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
          <Upload
            aria-hidden="true"
            className="h-5 w-5"
          />
        </div>

        <div className="flex-1">
          <Typography
            as="h3"
            variant="heading4"
          >
            {translations.label}
          </Typography>

          <Typography
            variant="bodySmall"
            tone="secondary"
            className="mt-2"
          >
            {translations.description}
          </Typography>

          <div className="mt-3 text-xs text-[var(--text-muted)]">
            {translations.supportedFiles}
            {" · "}
            {translations.maximumSize}
          </div>
        </div>
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
        disabled={isExtracting}
        onChange={(event) => {
          const file =
            event.target.files?.[0];

          if (file) {
            void handleFile(file);
          }
        }}
        className="sr-only"
      />

      <div className="mt-5 flex flex-wrap gap-3">
        <label
          htmlFor={inputId}
          className={cn(
            "inline-flex min-h-11 cursor-pointer",
            "items-center justify-center gap-2",
            "rounded-[var(--radius-md)]",
            "bg-[var(--color-primary)] px-5",
            "font-semibold text-white",
            "transition-colors",
            "hover:bg-[var(--color-primary-dark)]",
            isExtracting &&
              "pointer-events-none opacity-70"
          )}
        >
          {isExtracting ? (
            <LoaderCircle
              aria-hidden="true"
              className="h-4 w-4 animate-spin"
            />
          ) : (
            <FileText
              aria-hidden="true"
              className="h-4 w-4"
            />
          )}

          <span>
            {isExtracting
              ? translations.extracting
              : result
                ? translations.replaceFile
                : translations.chooseFile}
          </span>
        </label>

        {result ? (
          <button
            type="button"
            onClick={clearFile}
            className={cn(
              "inline-flex min-h-11",
              "items-center justify-center gap-2",
              "rounded-[var(--radius-md)]",
              "border border-[var(--border-color)]",
              "bg-white px-5 font-semibold",
              "transition-colors",
              "hover:border-red-300",
              "hover:text-red-700"
            )}
          >
            <X
              aria-hidden="true"
              className="h-4 w-4"
            />

            <span>
              {translations.removeFile}
            </span>
          </button>
        ) : null}
      </div>

      {result ? (
        <div className="mt-5 rounded-[var(--radius-md)] border border-[var(--border-color)] bg-white p-4">
          <div className="flex items-center gap-3">
            <CheckCircle2
              aria-hidden="true"
              className="h-5 w-5 text-[var(--color-primary)]"
            />

            <span className="font-semibold">
              {translations.extracted}
            </span>
          </div>

          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <DocumentMetric
              label={translations.fileName}
              value={result.fileName}
            />

            <DocumentMetric
              label={translations.fileType}
              value={
                result.fileType.toUpperCase()
              }
            />

            {result.pageCount ? (
              <DocumentMetric
                label={
                  translations.pageCount
                }
                value={String(
                  result.pageCount
                )}
              />
            ) : null}

            <DocumentMetric
              label={translations.wordCount}
              value={String(
                result.wordCount
              )}
            />
          </dl>
        </div>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="mt-4 rounded-[var(--radius-md)] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

function DocumentMetric({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div>
      <dt className="text-[var(--text-muted)]">
        {label}
      </dt>

      <dd className="mt-1 break-words font-semibold">
        {value}
      </dd>
    </div>
  );
}