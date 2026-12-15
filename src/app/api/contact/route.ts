import { NextResponse } from "next/server";
import {
  MESSAGE_MIN,
  NAME_MIN,
  NOT_PROVIDED,
  isValidEmail,
  isValidPhone,
} from "@/components/forms/validation";
import { notifyNewLead } from "@/lib/lead-notifications";
import { prisma } from "@/lib/prisma";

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

const personTypes: readonly string[] = ["student", "employee", "other"];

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

    const valid =
      isText(body.name, NAME_MIN, 150) &&
      hasValidContact(body.phone, body.email) &&
      isText(body.message, MESSAGE_MIN, 5000) &&
      // Everything below is optional and may be an empty string.
      (body.personType === "" ||
        personTypes.includes(String(body.personType))) &&
      isText(body.organizationName, 0, 200) &&
      isText(body.subject, 0, 200);

    if (!valid) {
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

    const email = clean(body.email).toLowerCase();

    const contactData = {
      locale: isArabic ? "ar" : "en",
      name: clean(body.name),
      email: email || NOT_PROVIDED,
      phone: clean(body.phone) || NOT_PROVIDED,
      personType: clean(body.personType) || NOT_PROVIDED,
      organizationName: clean(body.organizationName) || null,
      subject: clean(body.subject) || NOT_PROVIDED,
      message: clean(body.message),
    };

    let messageId: string | null = null;

    try {
      const contactMessage =
        await prisma.contactMessage.create({
          data: contactData,
        });

      messageId = contactMessage.id;
    } catch (databaseError) {
      console.error(
        "CONTACT API DATABASE ERROR:",
        databaseError
      );
    }

    const notification = await notifyNewLead({
      kind: "contact",
      name: contactData.name,
      // Becomes the reply-to address of the alert, so it has to be valid.
      email: email || "not-provided@example.com",
      phone: contactData.phone,
      locale: contactData.locale,
      recordId: messageId,
      fields: [
        ["Person type", contactData.personType],
        ["Organization", contactData.organizationName],
        ["Subject", contactData.subject],
        ["Message", contactData.message],
      ],
    });

    if (!messageId && !notification.delivered) {
      throw new Error(
        "Contact message was neither saved nor forwarded."
      );
    }

    return NextResponse.json(
      {
        success: true,
        messageId,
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
