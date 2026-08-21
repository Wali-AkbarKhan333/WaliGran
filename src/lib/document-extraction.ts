import mammoth from "mammoth";
import {
  extractText,
  getDocumentProxy,
} from "unpdf";

import type {
  DocumentExtractionResult,
  SupportedDocumentType,
} from "@/types/document-extraction";

export const maximumDocumentSize =
  5 * 1024 * 1024;

const supportedMimeTypes = new Set([
  "application/pdf",

  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

  "text/plain",
]);

const supportedExtensions = new Set([
  "pdf",
  "docx",
  "txt",
]);

export async function extractDocumentText(
  file: File
): Promise<DocumentExtractionResult> {
  validateDocument(file);

  const fileType = getFileType(file);
  const arrayBuffer = await file.arrayBuffer();

  switch (fileType) {
    case "pdf":
      return extractPdfText(
        file.name,
        arrayBuffer
      );

    case "docx":
      return extractDocxText(
        file.name,
        arrayBuffer
      );

    case "txt":
      return extractPlainText(
        file.name,
        arrayBuffer
      );

    default:
      throw new Error(
        "Unsupported document type."
      );
  }
}

function validateDocument(file: File) {
  if (!file.name.trim()) {
    throw new Error(
      "The uploaded file does not have a valid name."
    );
  }

  if (file.size <= 0) {
    throw new Error(
      "The uploaded file is empty."
    );
  }

  if (file.size > maximumDocumentSize) {
    throw new Error(
      "The uploaded file exceeds the 5 MB limit."
    );
  }

  const extension = getExtension(file.name);

  const validExtension =
    supportedExtensions.has(extension);

  const validMimeType =
    !file.type ||
    supportedMimeTypes.has(file.type);

  if (!validExtension || !validMimeType) {
    throw new Error(
      "Only PDF, DOCX, and TXT files are supported."
    );
  }
}

function getFileType(
  file: File
): SupportedDocumentType {
  const extension = getExtension(file.name);

  if (extension === "pdf") {
    return "pdf";
  }

  if (extension === "docx") {
    return "docx";
  }

  if (extension === "txt") {
    return "txt";
  }

  throw new Error(
    "Unsupported document type."
  );
}

async function extractPdfText(
  fileName: string,
  arrayBuffer: ArrayBuffer
): Promise<DocumentExtractionResult> {
  const document = await getDocumentProxy(
    new Uint8Array(arrayBuffer)
  );

  const extraction = await extractText(
    document,
    {
      mergePages: true,
    }
  );

  const rawText = Array.isArray(
    extraction.text
  )
    ? extraction.text.join("\n\n")
    : extraction.text;

  const text = cleanExtractedText(rawText);

  ensureUsefulText(text);

  return createResult({
    fileName,
    fileType: "pdf",
    text,
    pageCount: extraction.totalPages,
    warnings: [],
  });
}

async function extractDocxText(
  fileName: string,
  arrayBuffer: ArrayBuffer
): Promise<DocumentExtractionResult> {
  const result =
    await mammoth.extractRawText({
      buffer: Buffer.from(arrayBuffer),
    });

  const text = cleanExtractedText(
    result.value
  );

  ensureUsefulText(text);

  return createResult({
    fileName,
    fileType: "docx",
    text,

    warnings: result.messages.map(
      (message) => message.message
    ),
  });
}

function extractPlainText(
  fileName: string,
  arrayBuffer: ArrayBuffer
): DocumentExtractionResult {
  const decoder = new TextDecoder(
    "utf-8",
    {
      fatal: false,
    }
  );

  const text = cleanExtractedText(
    decoder.decode(arrayBuffer)
  );

  ensureUsefulText(text);

  return createResult({
    fileName,
    fileType: "txt",
    text,
    warnings: [],
  });
}

function createResult({
  fileName,
  fileType,
  text,
  pageCount,
  warnings,
}: {
  fileName: string;
  fileType: SupportedDocumentType;
  text: string;
  pageCount?: number;
  warnings: string[];
}): DocumentExtractionResult {
  return {
    fileName,
    fileType,
    text,

    characterCount: text.length,

    wordCount: countWords(text),

    ...(pageCount
      ? {
          pageCount,
        }
      : {}),

    warnings,
  };
}

function cleanExtractedText(
  value: string
): string {
  return value
    .replace(/\u0000/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function ensureUsefulText(text: string) {
  if (text.length < 50) {
    throw new Error(
      "Very little readable text was found in the document."
    );
  }
}

function getExtension(
  fileName: string
): string {
  return (
    fileName
      .split(".")
      .pop()
      ?.toLowerCase() ?? ""
  );
}

function countWords(
  value: string
): number {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}