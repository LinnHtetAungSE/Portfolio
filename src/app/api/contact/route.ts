import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

const unavailable = "The form is temporarily unavailable. Please email me directly.";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Enter a name, email address, and message." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Enter a name, email address, and message." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  if (typeof fields.website === "string" && fields.website.trim()) {
    return NextResponse.json({ success: true });
  }

  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";

  if (!name || name.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || message.length > 4000) {
    return NextResponse.json({ error: "Enter a valid email and keep your name and message within the form limits." }, { status: 400 });
  }

  const apiKey = process.env.SENDGRID_API_KEY;
  const hostEmail = process.env.SENDGRID_ACCOUNT_EMAIL;
  const templateId = process.env.SENDGRID_GET_IN_TOUCH_HOST_TEMPLATE_ID;
  if (!apiKey || !hostEmail || !templateId) {
    return NextResponse.json({ error: unavailable }, { status: 503 });
  }

  try {
    sgMail.setApiKey(apiKey);
    await sgMail.send({
      from: { email: hostEmail },
      to: { email: hostEmail },
      replyTo: { email },
      templateId,
      dynamicTemplateData: { name, email, message },
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: unavailable }, { status: 502 });
  }
}
