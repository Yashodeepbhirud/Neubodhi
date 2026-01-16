// import nodemailer from "nodemailer";

// export async function POST(req) {
//   try {
//     const { name, email, message } = await req.json();

//     if (!name || !email || !message) {
//       return new Response(JSON.stringify({ success: false }), { status: 400 });
//     }

//     console.log("ENV CHECK:", {
//       SMTP_USER: process.env.SMTP_USER,
//       SMTP_PASS: process.env.SMTP_PASS ? "LOADED" : "MISSING",
//       RECEIVER_EMAIL: process.env.RECEIVER_EMAIL,
//     });

//     const transporter = nodemailer.createTransport({
//       host: "smtp.gmail.com",
//       port: 587,
//       secure: false,
//       auth: {
//         user: process.env.SMTP_USER,
//         pass: process.env.SMTP_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"Neubodhi Contact" <${process.env.SMTP_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       subject: "New Contact Message",
//       html: `
//         <p><strong>Name:</strong> ${name}</p>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Message:</strong> ${message}</p>
//       `,
//     });

//     return new Response(JSON.stringify({ success: true }), { status: 200 });

//   } catch (error) {
//     console.error("Email error:", error);
//     return new Response(JSON.stringify({ success: false }), { status: 500 });
//   }
// }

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
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465, // true for 465, false for 587
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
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

