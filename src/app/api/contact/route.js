import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ success: false, error: "Missing fields" }), { status: 400 });
    }

    // Ensure env variables exist
    const { SMTP_USER, SMTP_PASS, RECEIVER_EMAIL } = process.env;
    if (!SMTP_USER || !SMTP_PASS || !RECEIVER_EMAIL) {
      return new Response(JSON.stringify({ success: false, error: "Server misconfigured" }), { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Neubodhi Contact" <${SMTP_USER}>`,
      to: RECEIVER_EMAIL,
      subject: "New Contact Message",
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });

  } catch (error) {
    console.error("Email error:", error);
    // Always return valid JSON
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
