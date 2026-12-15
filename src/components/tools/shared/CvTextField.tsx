"use client";

import { LoaderCircle, Upload } from "lucide-react";
import { useState } from "react";

import { TextField } from "@/components/tools/shared/fields";
import type { ToolSharedCopy } from "@/components/tools/shared/copy";
import type { DocumentExtractionResult } from "@/types/document-extraction";

interface CvTextFieldProps {
  id: string;
  copy: ToolSharedCopy["cv"];
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export const minimumCvLength = 250;
export const maximumCvLength = 30000;

const maximumFileSize = 5 * 1024 * 1024;
const allowedFile = /\.(pdf|docx|txt)$/i;

/** Upload a file or paste text. Either way the visitor sees what is checked. */
export function CvTextField({
  id,
  copy,
  value,
  error,
  onChange,
}: Readonly<CvTextFieldProps>) {
  const [isReading, setIsReading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");
  const length = value.trim().length;

  async function readFile(file: File) {
    setFileName("");

    if (!allowedFile.test(file.name)) {
      setFileError(copy.wrongType);
      return;
    }

    if (file.size > maximumFileSize) {
      setFileError(copy.tooLarge);
      return;
    }

    setFileError("");
    setIsReading(true);

    try {
      const body = new FormData();
      body.append("file", file);

      const response = await fetch("/api/documents/extract", {
        method: "POST",
        body,
      });
      const data = (await response.json()) as {
        result?: DocumentExtractionResult;
      };

      if (!response.ok || !data.result) {
        throw new Error("Text extraction failed");
      }

      onChange(data.result.text.slice(0, maximumCvLength));
      setFileName(file.name);
    } catch {
      setFileError(copy.unreadable);
    } finally {
      setIsReading(false);
    }
  }

  return (
    <div>
      <label className="flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-[var(--radius-md)] border-2 border-dashed border-[var(--color-primary)] bg-[var(--color-primary-light)] px-4 py-3 text-center font-semibold text-[var(--color-primary)] hover:bg-[#dcebf8] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--color-primary)] has-[:focus-visible]:ring-offset-2">
        {isReading ? (
          <LoaderCircle
            aria-hidden="true"
            className="h-5 w-5 shrink-0 animate-spin motion-reduce:animate-none"
          />
        ) : (
          <Upload aria-hidden="true" className="h-5 w-5 shrink-0" />
        )}
        <span>{isReading ? copy.reading : copy.upload}</span>
        <input
          type="file"
          accept=".pdf,.docx,.txt"
          disabled={isReading}
          aria-describedby={`${id}-file-status`}
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";

            if (file) {
              void readFile(file);
            }
          }}
        />
      </label>
      <p
        id={`${id}-file-status`}
        role="status"
        className={
          fileError
            ? "mt-1.5 font-medium text-red-700"
            : "mt-1.5 break-words text-sm text-[var(--text-secondary)]"
        }
      >
        {fileError || (fileName ? `${copy.readFrom} ${fileName}` : copy.fileRules)}
      </p>

      <div className="mt-4">
        <TextField
          id={id}
          label={copy.paste}
          rows={7}
          maxLength={maximumCvLength}
          value={value}
          onChange={onChange}
          placeholder={copy.placeholder}
          error={error}
          hint={
            length > 0 && length < minimumCvLength
              ? `${length} / ${minimumCvLength} ${copy.characters}`
              : copy.hint
          }
        />
      </div>
    </div>
  );
}
