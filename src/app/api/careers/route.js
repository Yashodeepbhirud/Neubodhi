import { NextResponse } from "next/server";
import path from "path";
import {
  ALLOWED_RESUME_MIME_TYPES,
  validateCareersApplication,
} from "@/lib/careers-application";
import { getContactMailConfig } from "@/lib/email/contact-config";
import { sendCareersEmails } from "@/lib/email/send-careers-emails";
import { verifySmtpConnection } from "@/lib/email/smtp-transporter";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("resume");
    const fullName = String(formData.get("fullName") ?? "");
    const email = String(formData.get("email") ?? "");
    const experience = String(formData.get("experience") ?? "");
    const githubPortfolio = String(formData.get("githubPortfolio") ?? "");
    const currentCtc = String(formData.get("currentCtc") ?? "");
    const position = String(formData.get("position") ?? "").trim();

    const validation = validateCareersApplication({
      fullName,
      email,
      experience,
      githubPortfolio,
      currentCtc,
      resumeFile: file instanceof File ? file : null,
    });

    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fix the errors below and try again.",
          errors: validation.errors,
          resumeError: validation.resumeError,
        },
        { status: 400 },
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "No resume uploaded.",
          resumeError: "Please upload your resume.",
        },
        { status: 400 },
      );
    }

    if (file.type && !ALLOWED_RESUME_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid file type.",
          resumeError: "Resume must be a PDF, DOC, or DOCX file.",
        },
        { status: 400 },
      );
    }

    const mailConfig = getContactMailConfig();
    if (!mailConfig.ok) {
      console.error("Missing SMTP environment variables for careers");
      return NextResponse.json(
        { success: false, message: mailConfig.error },
        { status: 500 },
      );
    }

    try {
      await verifySmtpConnection();
    } catch (authError) {
      console.error("SMTP login failed:", authError);
      return NextResponse.json(
        {
          success: false,
          message:
            process.env.NODE_ENV === "development"
              ? `Mail login failed: ${authError.message}`
              : "Mail service unavailable. Please try again later.",
        },
        { status: 500 },
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const safeName = path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, "_");

    const applicationFields = {
      name: fullName.trim(),
      email: email.trim(),
      position: position || null,
      experience: experience.trim(),
      githubPortfolio: githubPortfolio.trim(),
      currentCtc: currentCtc.trim() || null,
      resumeFileName: safeName,
    };

    const { senderEmail, adminRecipients } = mailConfig;

    await sendCareersEmails({
      senderEmail,
      adminRecipients,
      applicantEmail: applicationFields.email,
      resumeAttachment: {
        filename: safeName,
        content: buffer,
        contentType: file.type || "application/octet-stream",
      },
      applicationFields,
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully",
    });
  } catch (error) {
    console.error("CAREERS API ERROR:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          process.env.NODE_ENV === "development"
            ? error.message
            : "Submission failed. Please try again.",
      },
      { status: 500 },
    );
  }
}
