import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const formData = await req.formData();
  const name = String(formData.get("name") || "");
  const email = String(formData.get("email") || "");
  const message = String(formData.get("message") || "");

  // TODO: Wire this up to your email provider (Resend, SendGrid, SMTP) or CRM.
  // Example with Resend:
  // const resend = new Resend(process.env.RESEND_API_KEY!);
  // await resend.emails.send({ from: "...", to: process.env.CONTACT_TO!, subject: `New inquiry from ${name}`, text: `${message}\n\nReply to: ${email}` });

  console.log("New inquiry:", { name, email, message });
  return NextResponse.redirect(new URL("/contact?sent=1", req.url), { status: 303 });
}