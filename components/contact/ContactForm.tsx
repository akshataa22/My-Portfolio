"use client";

import { Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

type FieldName = "name" | "email" | "message";

type FieldErrors = Partial<Record<FieldName, string>>;

type FormStatus = "idle" | "ready";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mailboxHref(to: string, name: string, senderEmail: string, subject: string, message: string) {
  const mailSubject = subject || `Portfolio note from ${name}`;
  const body = `${message}\n\n— ${name}\n${senderEmail}`;
  return `mailto:${to}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
}

const controlClassName =
  "w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink outline-none placeholder:text-muted focus-visible:border-ink";

function validateFields(fields: Record<FieldName, string>): FieldErrors {
  const errors: FieldErrors = {};

  if (fields.name.length === 0) {
    errors.name = "Enter your name.";
  }

  if (fields.email.length === 0) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_PATTERN.test(fields.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (fields.message.length < 10) {
    errors.message = "Write a message of at least 10 characters.";
  }

  return errors;
}

export function ContactForm({ email }: { email: string }) {
  const formId = useId();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [draftHref, setDraftHref] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const senderEmail = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const honeypot = String(data.get("fax") ?? "").trim();
    const errors = validateFields({ name, email: senderEmail, message });

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setStatus("idle");
      return;
    }

    if (honeypot.length > 0) {
      form.reset();
      setStatus("ready");
      return;
    }

    const href = mailboxHref(email, name, senderEmail, subject, message);
    setDraftHref(href);
    setStatus("ready");
    form.reset();
    window.location.href = href;
  }

  if (status === "ready") {
    return (
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-background p-4">
        <p role="status" className="font-display text-2xl font-semibold text-ink">
          Your email app has this note.
        </p>
        <p className="text-muted">Send it there and it lands in my inbox. I reply from the same address.</p>
        {draftHref ? (
          <a href={draftHref} className="self-start text-sm text-ink underline decoration-line underline-offset-4">
            Open the email again
          </a>
        ) : null}
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="self-start rounded-full border border-ink px-5 py-2.5 font-medium text-ink transition-colors hover:bg-ink hover:text-background"
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 rounded-2xl border border-line bg-background p-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${formId}-fax`}>
          Fax
          <input id={`${formId}-fax`} name="fax" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          id={`${formId}-name`}
          name="name"
          label="Full name"
          autoComplete="name"
          error={fieldErrors.name}
          placeholder="Your name"
        />
        <Field
          id={`${formId}-email`}
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          error={fieldErrors.email}
          placeholder="you@company.com"
        />
      </div>

      <Field
        id={`${formId}-subject`}
        name="subject"
        label="Subject"
        autoComplete="off"
        placeholder="The role, the team, or the timeline"
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${formId}-message`} className="text-sm text-muted">
          Message
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={2}
          placeholder="How I can help."
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={fieldErrors.message ? `${formId}-message-error` : undefined}
          className={`${controlClassName} h-10 resize-none py-2 leading-5`}
        />
        {fieldErrors.message ? (
          <p id={`${formId}-message-error`} className="text-sm text-accent">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div className="border-t border-line pt-3">
        <button
          type="submit"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
        >
          <Send className="size-4" aria-hidden />
          Send message
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email";
  autoComplete: string;
  placeholder: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm text-muted">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${controlClassName} h-10`}
      />
      {error ? (
        <p id={`${id}-error`} className="text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}
