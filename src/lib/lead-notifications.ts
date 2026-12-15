/*
 * Server-side only: import this from API routes, never from client components.
 *
 * Sends an alert when a visitor submits a consultation request or
 * a contact message, so leads are not left unseen in the database.
 *
 * Channels are enabled only when their environment variables are set:
 *
 *   Telegram: LEAD_NOTIFY_TELEGRAM_BOT_TOKEN, LEAD_NOTIFY_TELEGRAM_CHAT_ID
 *   Email (Resend): RESEND_API_KEY, LEAD_NOTIFY_EMAIL_TO,
 *                   optional LEAD_NOTIFY_EMAIL_FROM
 *
 * Notification failures are logged and never thrown, so a slow or
 * misconfigured channel cannot break form submission.
 */

export interface LeadNotification {
  kind: "consultation" | "contact";
  name: string;
  /** Missing when the visitor gave only a phone number. */
  email?: string;
  /** Missing when the visitor gave only an email address. */
  phone?: string;
  locale: string;
  /** Ordered label/value pairs describing the submission. */
  fields: ReadonlyArray<readonly [label: string, value: string | null | undefined]>;
  /** Database id, when the record was saved. */
  recordId?: string | null;
}

export interface LeadNotificationResult {
  /** True if at least one channel delivered the alert. */
  delivered: boolean;
  /** True if no channel is configured. */
  unconfigured: boolean;
}

const REQUEST_TIMEOUT_MS = 6000;
const TELEGRAM_MAX_LENGTH = 4000;

export async function notifyNewLead(
  lead: LeadNotification
): Promise<LeadNotificationResult> {
  const subject = buildSubject(lead);
  const text = buildText(lead);

  const attempts: Promise<boolean>[] = [];

  const telegramToken = process.env.LEAD_NOTIFY_TELEGRAM_BOT_TOKEN;
  const telegramChatId = process.env.LEAD_NOTIFY_TELEGRAM_CHAT_ID;

  if (telegramToken && telegramChatId) {
    attempts.push(
      sendTelegram(telegramToken, telegramChatId, `${subject}\n\n${text}`)
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.LEAD_NOTIFY_EMAIL_TO;

  if (resendKey && emailTo) {
    attempts.push(
      sendEmail({
        apiKey: resendKey,
        to: emailTo,
        from:
          process.env.LEAD_NOTIFY_EMAIL_FROM ||
          "Wali Gran <onboarding@resend.dev>",
        replyTo: lead.email,
        subject,
        text,
      })
    );
  }

  if (attempts.length === 0) {
    console.warn(
      "LEAD NOTIFICATION: no channel configured; lead was not forwarded."
    );

    return { delivered: false, unconfigured: true };
  }

  const results = await Promise.all(attempts);

  return {
    delivered: results.some(Boolean),
    unconfigured: false,
  };
}

function buildSubject(lead: LeadNotification): string {
  const label =
    lead.kind === "consultation"
      ? "New consultation request"
      : "New contact message";

  return `${label}: ${lead.name}`;
}

function buildText(lead: LeadNotification): string {
  const lines = [
    `Name: ${lead.name}`,
    `Email: ${lead.email || "not given"}`,
    `Phone: ${lead.phone || "not given"}`,
    ...(lead.phone
      ? [`WhatsApp: https://wa.me/${lead.phone.replace(/\D/g, "")}`]
      : []),
    `Site language: ${lead.locale}`,
    "",
  ];

  for (const [label, value] of lead.fields) {
    const trimmed = value?.trim();

    if (trimmed) {
      lines.push(`${label}: ${trimmed}`);
    }
  }

  lines.push(
    "",
    lead.recordId
      ? `Saved to database (id ${lead.recordId}).`
      : "WARNING: this submission was NOT saved to the database."
  );

  return lines.join("\n");
}

async function sendTelegram(
  token: string,
  chatId: string,
  text: string
): Promise<boolean> {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text:
            text.length > TELEGRAM_MAX_LENGTH
              ? `${text.slice(0, TELEGRAM_MAX_LENGTH)}\n…(truncated)`
              : text,
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      }
    );

    if (!response.ok) {
      console.error(
        "LEAD NOTIFICATION: Telegram responded with status",
        response.status
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("LEAD NOTIFICATION: Telegram request failed", error);
    return false;
  }
}

async function sendEmail({
  apiKey,
  to,
  from,
  replyTo,
  subject,
  text,
}: {
  apiKey: string;
  to: string;
  from: string;
  replyTo?: string;
  subject: string;
  text: string;
}): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to
          .split(",")
          .map((address) => address.trim())
          .filter(Boolean),
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        text,
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(
        "LEAD NOTIFICATION: Resend responded with status",
        response.status
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("LEAD NOTIFICATION: email request failed", error);
    return false;
  }
}
