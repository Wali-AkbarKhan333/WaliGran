import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

interface NewsletterRequestBody {
  email?: unknown;
  locale?: unknown;
}

export async function POST(
  request: Request
) {
  try {
    const body =
      (await request.json()) as
        NewsletterRequestBody;

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const locale =
      body.locale === "ar"
        ? "ar"
        : "en";

    if (
      !email ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {
      return NextResponse.json(
        {
          error:
            locale === "ar"
              ? "يرجى إدخال بريد إلكتروني صالح."
              : "Please enter a valid email address.",
        },
        {
          status: 400,
        }
      );
    }

    const subscriber =
      await prisma.newsletterSubscriber.upsert({
        where: {
          email,
        },

        update: {
          locale,
          isActive: true,
          unsubscribedAt: null,
        },

        create: {
          email,
          locale,
        },
      });

    return NextResponse.json(
      {
        success: true,
        subscriberId:
          subscriber.id,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "NEWSLETTER API ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "The newsletter subscription could not be processed.",
      },
      {
        status: 500,
      }
    );
  }
}