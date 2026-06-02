import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import {
  ALLOWED_RESUME_MIME_TYPES,
  validateCareersApplication,
} from "@/lib/careers-application";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("resume");
    const fullName = String(formData.get("fullName") ?? "");
    const experience = String(formData.get("experience") ?? "");
    const githubPortfolio = String(formData.get("githubPortfolio") ?? "");
    const currentCtc = String(formData.get("currentCtc") ?? "");
    const position = String(formData.get("position") ?? "").trim();

    const validation = validateCareersApplication({
      fullName,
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

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), "uploads/resumes");

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const safeName = path.basename(file.name).replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileName = `resume_${Date.now()}_${safeName}`;
    const filePath = path.join(uploadDir, fileName);

    fs.writeFileSync(filePath, buffer);

    const metadataPath = path.join(
      uploadDir,
      fileName.replace(/\.[^.]+$/, "") + ".json",
    );
    fs.writeFileSync(
      metadataPath,
      JSON.stringify(
        {
          fullName: fullName.trim(),
          experience: experience.trim(),
          githubPortfolio: githubPortfolio.trim(),
          currentCtc: currentCtc.trim() || null,
          position: position || null,
          submittedAt: new Date().toISOString(),
          resumeFile: fileName,
        },
        null,
        2,
      ),
    );

    return NextResponse.json({
      success: true,
      message: "Resume submitted successfully",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Upload failed. Please try again." },
      { status: 500 },
    );
  }
}
