"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle" };

const inputStyles =
  "mt-1 block w-full rounded-md border border-line bg-field px-3 py-2 text-white aria-invalid:border-danger";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  const fieldProps = (name: "name" | "email" | "message") => ({
    id: name,
    name,
    required: true,
    defaultValue: state.values?.[name],
    "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
    className: inputStyles,
  });

  return (
    <form action={formAction} className="max-w-md space-y-4">
      <div>
        <label htmlFor="name">Name</label>
        <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={100} />
        <FieldError id="name-error" errors={state.errors?.name} />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} />
        <FieldError id="email-error" errors={state.errors?.email} />
      </div>

      <div>
        <label htmlFor="message">Message</label>
        <textarea {...fieldProps("message")} rows={6} maxLength={5000} />
        <FieldError id="message-error" errors={state.errors?.message} />
      </div>

      {/* Honeypot, see actions.ts */}
      <div hidden>
        <label htmlFor="contact_ref">Leave this empty</label>
        <input id="contact_ref" name="contact_ref" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="cursor-pointer rounded bg-button px-3 py-1.5 font-semibold text-white shadow-sm hover:bg-button-hover disabled:cursor-default disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>

      <p
        aria-live="polite"
        className={state.status === "error" ? "text-danger" : "text-success"}
      >
        {state.message}
      </p>
    </form>
  );
}

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors) return null;
  return <p id={id} className="mt-1 text-sm text-danger">{errors[0]}</p>;
}
