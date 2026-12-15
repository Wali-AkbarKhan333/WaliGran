import { NextResponse } from "next/server";
import {
  MESSAGE_MIN,
  NAME_MIN,
  NOT_PROVIDED,
  consultationServices,
  isValidEmail,
  isValidPhone,
} from "@/components/forms/validation";
import { notifyNewLead } from "@/lib/lead-notifications";
import { prisma } from "@/lib/prisma";

const userTypes = [
  "student",
  "employee",
  "graduate",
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
      isText(body.name, NAME_MIN, 150) &&
      hasValidContact(body.phone, body.email) &&
      isAllowedValue(body.service, consultationServices) &&
      isText(body.goals, MESSAGE_MIN, 5000) &&
      // Everything below is optional and may be an empty string.
      isOptionalChoice(body.userType, userTypes) &&
      isText(body.organizationName, 0, 200) &&
      isText(body.targetArea, 0, 200) &&
      isOptionalChoice(body.preferredLanguage, languages) &&
      isOptionalChoice(body.preferredContactMethod, contactMethods) &&
      isText(body.background, 0, 5000) &&
      isOptionalDate(body.preferredDate) &&
      isOptionalTime(body.preferredTime) &&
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

    const locale = isArabic ? "ar" : "en";
    const email = clean(body.email).toLowerCase();

    const consultationData = {
      locale,
      name: clean(body.name),
      email: email || NOT_PROVIDED,
      phone: clean(body.phone) || NOT_PROVIDED,
      userType: clean(body.userType) || NOT_PROVIDED,
      organizationName: clean(body.organizationName) || null,
      service: clean(body.service),
      targetArea: clean(body.targetArea) || NOT_PROVIDED,
      preferredLanguage: clean(body.preferredLanguage) || locale,
      preferredContactMethod:
        clean(body.preferredContactMethod) || NOT_PROVIDED,
      background: clean(body.background) || NOT_PROVIDED,
      goals: clean(body.goals),
      preferredDate: clean(body.preferredDate) || null,
      preferredTime: clean(body.preferredTime) || null,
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
      // Becomes the reply-to address of the alert, so it has to be valid.
      email: email || "not-provided@example.com",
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

function isText(value: unknown, minimum: number, maximum: number): boolean {
  return (
    typeof value === "string" &&
    value.trim().length >= minimum &&
    value.length <= maximum
  );
}

/** A phone or an email is enough, but whatever is filled in must be valid. */
function hasValidContact(phone: unknown, email: unknown): boolean {
  if (typeof phone !== "string" || typeof email !== "string") {
    return false;
  }

  return (
    Boolean(phone.trim() || email.trim()) &&
    (!phone.trim() || isValidPhone(phone)) &&
    (!email.trim() || isValidEmail(email))
  );
}

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isAllowedValue(value: unknown, allowed: readonly string[]): boolean {
  return typeof value === "string" && allowed.includes(value);
}

function isOptionalChoice(value: unknown, allowed: readonly string[]): boolean {
  return value === "" || isAllowedValue(value, allowed);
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
