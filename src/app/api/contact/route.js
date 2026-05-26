import nodemailer from "nodemailer";

/* Optional GET handler for sanity check */
export async function GET() {
  return new Response(
    JSON.stringify({ message: "Contact API is live" }),
    { status: 200 }
  );
}

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    // Validate input
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "All fields are required",
        }),
        { status: 400 }
      );
    }

    // Validate environment variables
    const {
      SMTP_HOST = "smtp.gmail.com",
      SMTP_PORT = "587",
      SMTP_USER,
      SMTP_PASS,
      RECEIVER_EMAIL,
    } = process.env;

    if (!SMTP_USER || !SMTP_PASS || !RECEIVER_EMAIL) {
      console.error("Missing SMTP environment variables");
      return new Response(
        JSON.stringify({ success: false, error: "Server configuration error" }),
        { status: 500 }
      );
    }

    // Create transporter using Gmail App Password
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });

    // Optional verify (can help catch misconfig issues early)
    await transporter.verify();

    // Send the email
    await transporter.sendMail({
      from: `"Neubodhi Contact" <${SMTP_USER}>`,
      to: RECEIVER_EMAIL,
      replyTo: email,
      subject: "New Contact Form Submission",
      html: `
        <h3>New Contact Request</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b></p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });

  } catch (error) {
    console.error("CONTACT API ERROR:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: process.env.NODE_ENV === "development"
          ? error.message
          : "Mail service unavailable",
      }),
      { status: 500 }
    );
  }
}

