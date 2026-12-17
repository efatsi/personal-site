"use server";

import { z } from "zod";
import { sendContactEmail } from "@/lib/email";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer."),
  email: z.string().trim().max(254, "That email is too long.").pipe(z.email("Enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(1, "Enter a message.")
    .max(5000, "Use 5,000 characters or fewer."),
});

type ContactFields = z.infer<typeof contactSchema>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof ContactFields, string[]>>;
  /** Returned on failure so the form can keep what was typed. */
  values?: ContactFields;
};

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const success: ContactState = {
    status: "success",
    message: "Thanks, your message has been sent.",
  };

  // Honeypot: people can't see this field, so anything in it came from a bot.
  if (formData.get("contact_ref")) return success;

  const text = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  const values = { name: text("name"), email: text("email"), message: text("message") };

  const result = contactSchema.safeParse(values);
  if (!result.success) {
    return {
      status: "error",
      message: "Check the highlighted fields and try again.",
      errors: z.flattenError(result.error).fieldErrors,
      values,
    };
  }

  try {
    await sendContactEmail(result.data);
  } catch (error) {
    console.error("Contact form: could not send email", error);
    return {
      status: "error",
      message: "Your message couldn’t be sent. Please try again in a few minutes.",
      values,
    };
  }

  return success;
}
