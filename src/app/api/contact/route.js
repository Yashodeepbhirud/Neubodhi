import { NextResponse } from "next/server";
import { validateContactForm } from "@/lib/contact-form";
import { getContactMailConfig } from "@/lib/email/contact-config";
import { sendContactEmails } from "@/lib/email/send-contact-emails";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ message: "Contact API is live" }, { status: 200 });
}

export async function POST(req) {
  try {
    const payload = await req.json();
    const validation = validateContactForm({
      name: payload?.name,
      email: payload?.email,
      subject: payload?.subject,
      message: payload?.message,
      requireMessage: true,
    });

    if (!validation.valid) {
      const firstError =
        Object.values(validation.errors)[0] || "Please check your form fields.";
      return NextResponse.json(
        { success: false, error: firstError, errors: validation.errors },
        { status: 400 },
      );
    }

    const { name, email, subject, message } = validation.values;

    const mailConfig = getContactMailConfig();
    if (!mailConfig.ok) {
      console.error("Missing SMTP environment variables");
      return NextResponse.json(
        { success: false, error: mailConfig.error },
        { status: 500 }
      );
    }

    const { senderEmail, adminRecipients } = mailConfig;

    await sendContactEmails({
      senderEmail,
      adminRecipients,
      name,
      email,
      subject,
      message,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("CONTACT API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          process.env.NODE_ENV === "development"
            ? error.message
            : "Mail service unavailable",
      },
      { status: 500 }
    );
  }
}
