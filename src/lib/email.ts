import "server-only";
import { Resend } from "resend";

type ContactEmail = { name: string; email: string; message: string };

export async function sendContactEmail({ name, email, message }: ContactEmail) {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    // Lets the form work locally without an email account. Never in production,
    // where it would silently drop messages.
    if (process.env.NODE_ENV === "development") {
      console.log("Contact form (email not configured, so not sent):", { name, email, message });
      return;
    }
    throw new Error("Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
  }

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `Website message from ${name.replace(/\s+/g, " ")}`,
    text: `From: ${name} <${email}>\n\n${message}`,
  });

  // The SDK returns API errors instead of throwing them.
  if (error) throw new Error(`Resend: ${error.message}`);
}
