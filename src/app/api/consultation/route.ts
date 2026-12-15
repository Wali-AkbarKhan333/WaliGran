import { NextResponse } from "next/server";
import { notifyNewLead } from "@/lib/lead-notifications";
import { prisma } from "@/lib/prisma";

const userTypes = [
  "student",
  "employee",
  "graduate",
  "other",
] as const;

const services = [
  "careerConsultation",
  "careerRoadmap",
  "courseSelection",
  "cvWriting",
  "cvCustomization",
  "coverLetterWriting",
  "linkedinCreation",
  "linkedinReview",
  "jobSearchStrategy",
  "applications5",
  "applications10",
  "applications20",
  "mockInterview",
  "fypDirection",
  "fypEndToEnd",
  "portfolioReview",
  "other",
] as const;

const languages = [
  "en",
  "ar",
] as const;

const contactMethods = [
  "whatsapp",
  "phone",
  "email",
] as const;

interface ConsultationRequestBody {
  locale?: unknown;

  name?: unknown;
  email?: unknown;
  phone?: unknown;

  userType?: unknown;
  organizationName?: unknown;

  service?: unknown;
  targetArea?: unknown;

  preferredLanguage?: unknown;
  preferredContactMethod?: unknown;

  background?: unknown;
  goals?: unknown;

  preferredDate?: unknown;
  preferredTime?: unknown;

  consent?: unknown;

  website?: unknown;
}

export async function POST(
  request: Request
) {
  try {
    const body =
      (await request.json()) as
        ConsultationRequestBody;

    const isArabic =
      body.locale === "ar";

    /*
     * Honeypot anti-spam field.
     * Real users should never fill this.
     */
    if (
      typeof body.website === "string" &&
      body.website.trim().length > 0
    ) {
      return NextResponse.json({
        success: true,
      });
    }

    const valid =
      isRequiredText(
        body.name,
        2,
        150
      ) &&
      isValidEmail(
        body.email
      ) &&
      isValidPhone(
        body.phone
      ) &&
      isAllowedValue(
        body.userType,
        userTypes
      ) &&
      isOptionalText(
        body.organizationName,
        200
      ) &&
      isAllowedValue(
        body.service,
        services
      ) &&
      isRequiredText(
        body.targetArea,
        2,
        200
      ) &&
      isAllowedValue(
        body.preferredLanguage,
        languages
      ) &&
      isAllowedValue(
        body.preferredContactMethod,
        contactMethods
      ) &&
      isRequiredText(
        body.background,
        40,
        5000
      ) &&
      isRequiredText(
        body.goals,
        30,
        5000
      ) &&
      isOptionalDate(
        body.preferredDate
      ) &&
      isOptionalTime(
        body.preferredTime
      ) &&
      body.consent === true;

    if (!valid) {
      return NextResponse.json(
        {
          error: isArabic
            ? "بيانات طلب الاستشارة غير صالحة."
            : "The consultation request contains invalid information.",
        },
        {
          status: 400,
        }
      );
    }

    const consultationData = {
      locale:
        body.locale === "ar"
          ? "ar"
          : "en",
    
      name: String(body.name).trim(),
    
      email: String(body.email)
        .trim()
        .toLowerCase(),
    
      phone: String(body.phone).trim(),
    
      userType: String(body.userType),
    
      organizationName:
        String(
          body.organizationName ?? ""
        ).trim() || null,
    
      service: String(body.service),
    
      targetArea:
        String(body.targetArea).trim(),
    
      preferredLanguage:
        String(
          body.preferredLanguage
        ),
    
      preferredContactMethod:
        String(
          body.preferredContactMethod
        ),
    
      background:
        String(body.background).trim(),
    
      goals:
        String(body.goals).trim(),
    
      preferredDate:
        String(
          body.preferredDate ?? ""
        ).trim() || null,
    
      preferredTime:
        String(
          body.preferredTime ?? ""
        ).trim() || null,
    };

    let requestId: string | null = null;

    try {
      const consultation =
        await prisma.consultationRequest.create({
          data: consultationData,
        });

      requestId = consultation.id;
    } catch (databaseError) {
      console.error(
        "CONSULTATION API DATABASE ERROR:",
        databaseError
      );
    }

    const notification = await notifyNewLead({
      kind: "consultation",
      name: consultationData.name,
      email: consultationData.email,
      phone: consultationData.phone,
      locale: consultationData.locale,
      recordId: requestId,
      fields: [
        ["Service", consultationData.service],
        ["User type", consultationData.userType],
        ["Organization", consultationData.organizationName],
        ["Target area", consultationData.targetArea],
        ["Preferred language", consultationData.preferredLanguage],
        ["Preferred contact", consultationData.preferredContactMethod],
        ["Preferred date", consultationData.preferredDate],
        ["Preferred time", consultationData.preferredTime],
        ["Background", consultationData.background],
        ["Goals", consultationData.goals],
      ],
    });

    /*
     * The lead is safe if it was stored or forwarded.
     * Only fail when both the database and every
     * notification channel failed.
     */
    if (!requestId && !notification.delivered) {
      throw new Error(
        "Consultation request was neither saved nor forwarded."
      );
    }

    return NextResponse.json(
      {
        success: true,
        requestId,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
  console.error(
    "CONSULTATION API ERROR:",
    error
  );

  return NextResponse.json(
    {
      error:
        "The consultation request could not be processed.",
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
  if (
    typeof value !== "string"
  ) {
    return false;
  }

  const normalized =
    value.replace(
      /[\s()-]/g,
      ""
    );

  return /^\+?\d{7,15}$/.test(
    normalized
  );
}

function isAllowedValue<
  Value extends string
>(
  value: unknown,
  allowed: readonly Value[]
): value is Value {
  return (
    typeof value === "string" &&
    allowed.includes(
      value as Value
    )
  );
}

function isOptionalDate(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    (
      value === "" ||
      /^\d{4}-\d{2}-\d{2}$/.test(
        value
      )
    )
  );
}

function isOptionalTime(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    (
      value === "" ||
      /^\d{2}:\d{2}$/.test(
        value
      )
    )
  );
}