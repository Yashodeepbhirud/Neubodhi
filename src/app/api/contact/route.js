import { after, NextResponse } from "next/server";
import { getContactMailConfig } from "@/lib/email/contact-config";
import { sendContactEmails } from "@/lib/email/send-contact-emails";
import { isValidEmail, trimText } from "@/lib/email/utils";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ message: "Contact API is live" }, { status: 200 });
}

export async function POST(req) {
  try {
    const payload = await req.json();
    const name = trimText(payload?.name);
    const email = trimText(payload?.email);
    const subject = trimText(payload?.subject);
    const message = trimText(payload?.message);

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required" },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    const mailConfig = getContactMailConfig();
    if (!mailConfig.ok) {
      console.error("Missing SMTP environment variables");
      return NextResponse.json(
        { success: false, error: mailConfig.error },
        { status: 500 }
      );
    }

    const { senderEmail, adminRecipients } = mailConfig;

    after(async () => {
      try {
        await sendContactEmails({
          senderEmail,
          adminRecipients,
          name,
          email,
          subject,
          message,
        });
      } catch (error) {
        console.error("CONTACT BACKGROUND EMAIL ERROR:", error);
      }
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
