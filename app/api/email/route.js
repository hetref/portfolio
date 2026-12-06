import { render } from "@react-email/render";
import WelcomeTemplate from "@/components/emails/WelcomeTemplate";
import { NextResponse } from "next/server";

const MELME_ENDPOINT = "https://api.melme.aryanshinde.in/v1/emails/send";
const FROM_EMAIL = "hello@aryanshinde.in";
const SENDER_NAME = "Aryan Shinde | Official";
const ADMIN_EMAIL = "shindearyan179@gmail.com";

async function sendMelMeEmail({ apiKey, to, subject, html, text }) {
  const response = await fetch(MELME_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM_EMAIL,
      senderName: SENDER_NAME,
      to,
      subject,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text().catch(() => "");
    throw new Error(`MelMe API error (${response.status}): ${errorBody}`);
  }

  return response.json().catch(() => ({}));
}

export async function POST(request) {
  const apiKey = process.env.MELME_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "MELME_API_KEY is not configured" },
      { status: 500 }
    );
  }

  try {
    const { u_name, u_email, u_phone, u_message } = await request.json();

    if (!u_name?.trim() || !u_email?.trim() || !u_phone?.trim()) {
      return NextResponse.json(
        { error: "Missing required contact fields" },
        { status: 400 }
      );
    }

    const submittedAt = new Date();
    const firstName = u_name.trim().split(/\s+/)[0] || "there";

    const adminProps = {
      u_name,
      u_email,
      u_phone,
      u_message,
      u_user: "admin",
      submittedAt,
    };

    const userProps = {
      u_name,
      u_email,
      u_phone,
      u_message,
      u_user: "user",
      submittedAt,
    };

    const [adminHtml, adminText, userHtml, userText] = await Promise.all([
      render(WelcomeTemplate(adminProps)),
      render(WelcomeTemplate(adminProps), { plainText: true }),
      render(WelcomeTemplate(userProps)),
      render(WelcomeTemplate(userProps), { plainText: true }),
    ]);

    await Promise.all([
      sendMelMeEmail({
        apiKey,
        to: ADMIN_EMAIL,
        subject: `New Portfolio Inquiry — ${u_name.trim()}`,
        html: adminHtml,
        text: adminText,
      }),
      sendMelMeEmail({
        apiKey,
        to: u_email.trim(),
        subject: `Thanks for reaching out, ${firstName} — Aryan Shinde`,
        html: userHtml,
        text: userText,
      }),
    ]);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Error sending email via MelMe:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to send email" },
      { status: 500 }
    );
  }
}
