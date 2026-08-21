import { NextResponse } from "next/server";

import {
  extractDocumentText,
  maximumDocumentSize,
} from "@/lib/document-extraction";

export const runtime = "nodejs";

export async function POST(
  request: Request
) {
  try {
    const formData =
      await request.formData();

    const uploadedValue =
      formData.get("file");

    if (!(uploadedValue instanceof File)) {
      return NextResponse.json(
        {
          error:
            "A document file is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      uploadedValue.size >
      maximumDocumentSize
    ) {
      return NextResponse.json(
        {
          error:
            "The uploaded file exceeds the 5 MB limit.",
        },
        {
          status: 413,
        }
      );
    }

    const result =
      await extractDocumentText(
        uploadedValue
      );

    return NextResponse.json({
      result,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "The document could not be processed.";

    return NextResponse.json(
      {
        error: message,
      },
      {
        status: 400,
      }
    );
  }
}