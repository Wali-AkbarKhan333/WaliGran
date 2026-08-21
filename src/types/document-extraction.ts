export type SupportedDocumentType =
  | "pdf"
  | "docx"
  | "txt";

export interface DocumentExtractionResult {
  fileName: string;
  fileType: SupportedDocumentType;
  text: string;
  characterCount: number;
  wordCount: number;
  pageCount?: number;
  warnings: string[];
}