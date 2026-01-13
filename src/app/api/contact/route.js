export async function POST(req) {
  try {
    const { name, email, message } = await req.json();
    const { SMTP_USER, SMTP_PASS, RECEIVER_EMAIL, SMTP_HOST, SMTP_PORT } = process.env;

    console.log("Env:", { SMTP_USER, SMTP_PASS: SMTP_PASS ? "SET" : "NOT SET", RECEIVER_EMAIL, SMTP_HOST, SMTP_PORT });

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ success: false, error: "Missing fields" }), { status: 400 });
    }

    if (!SMTP_USER || !SMTP_PASS || !RECEIVER_EMAIL) {
      return new Response(JSON.stringify({ success: false, error: "Server misconfigured" }), { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: false,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Neubodhi Contact" <${SMTP_USER}>`,
      to: RECEIVER_EMAIL,
      subject: "New Contact Message",
      html: `<p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Message:</strong> ${message}</p>`,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error("Email error:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}
