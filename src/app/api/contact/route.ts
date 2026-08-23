import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type ContactPersonType =
  | "student"
  | "employee"
  | "other";

interface ContactRequestBody {
  locale?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  personType?: unknown;
  organizationName?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const personTypes:
  readonly ContactPersonType[] = [
    "student",
    "employee",
    "other",
  ];

export async function POST(
  request: Request
) {
  try {
    const body =
      (await request.json()) as
        ContactRequestBody;

    const isArabic =
      body.locale === "ar";

    if (
      typeof body.website === "string" &&
      body.website.trim().length > 0
    ) {
      return NextResponse.json({
        success: true,
      });
    }

    if (
      !isRequiredText(
        body.name,
        2,
        150
      ) ||
      !isValidEmail(body.email) ||
      !isValidPhone(body.phone) ||
      !isPersonType(body.personType) ||
      !isOptionalText(
        body.organizationName,
        200
      ) ||
      !isRequiredText(
        body.subject,
        3,
        200
      ) ||
      !isRequiredText(
        body.message,
        30,
        5000
      )
    ) {
      return NextResponse.json(
        {
          error: isArabic
            ? "بيانات نموذج التواصل غير صالحة."
            : "The contact form contains invalid information.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Validated payload:
     *
     * name
     * email
     * phone
     * personType
     * organizationName
     * subject
     * message
     *
     * Connect this data to an email provider,
     * CRM, WhatsApp workflow, or database
     * before production deployment.
     */
    const contactData = {
      locale:
        body.locale === "ar"
          ? "ar"
          : "en",
    
      name: String(body.name).trim(),
    
      email: String(body.email)
        .trim()
        .toLowerCase(),
    
      phone: String(body.phone).trim(),
    
      personType:
        String(body.personType),
    
      organizationName:
        String(
          body.organizationName ?? ""
        ).trim() || null,
    
      subject:
        String(body.subject).trim(),
    
      message:
        String(body.message).trim(),
    };
    
    const contactMessage =
      await prisma.contactMessage.create({
        data: contactData,
      });
    
    return NextResponse.json(
      {
        success: true,
        messageId: contactMessage.id,
      },
      {
        status: 201,
      }
    );

  } catch (error) {
    console.error(
      "CONTACT API ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "The contact message could not be processed.",
      },
      {
        status: 500,
      }
    );

  }
  
}

function isRequiredText(
  value: unknown,
  minimum: number,
  maximum: number
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length >= minimum &&
    value.length <= maximum
  );
}

function isOptionalText(
  value: unknown,
  maximum: number
): value is string {
  return (
    typeof value === "string" &&
    value.length <= maximum
  );
}

function isValidEmail(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      value.trim()
    )
  );
}

function isValidPhone(
  value: unknown
): value is string {
  if (typeof value !== "string") {
    return false;
  }

  const normalized = value.replace(
    /[\s()-]/g,
    ""
  );

  return /^\+?\d{7,15}$/.test(
    normalized
  );
}

function isPersonType(
  value: unknown
): value is ContactPersonType {
  return (
    typeof value === "string" &&
    personTypes.includes(
      value as ContactPersonType
    )
  );
}
