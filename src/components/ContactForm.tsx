"use client";

import { Mail } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/data/site";

const TOPICS = ["A job", "A freelance project", "Something else"] as const;

const EMPTY = { name: "", email: "", topic: TOPICS[0] as string, message: "" };

type FormValues = typeof EMPTY;
type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const ORDER: Array<FieldName> = ["name", "email", "topic", "message"];

function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = ORDER.find((name) => found[name]);
    if (first) {
      setSent(false);
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    window.location.href = buildMailto(values);
    setSent(true);
  }

  /** Everything a control needs to be labelled, described and styled the same way. */
  function control(name: FieldName) {
    const error = errors[name];
    return {
      id: `contact-${name}`,
      name,
      value: values[name],
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
      ) => {
        setValues((current) => ({ ...current, [name]: event.target.value }));
        setErrors((current) => ({ ...current, [name]: undefined }));
      },
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `contact-${name}-error` : undefined,
      className: `w-full border-b-2 bg-ground-2 px-3 py-2.5 text-body ${
        error ? "border-error" : "border-line-control"
      }`,
    };
  }

  return (
    <form
      onSubmit={onSubmit}
      // Without JavaScript the browser hands the message to the email app itself.
      method="post"
      action={`mailto:${SITE.email}`}
      encType="text/plain"
      noValidate
      aria-label="Contact"
      className="grid min-w-0 gap-5 sm:grid-cols-2"
    >
      <Field name="name" label="Your name" error={errors.name}>
        <input {...control("name")} type="text" autoComplete="name" />
      </Field>
      <Field name="email" label="Your email" error={errors.email}>
        <input {...control("email")} type="email" autoComplete="email" />
      </Field>
      <Field name="topic" label="What is it about?" wide>
        <select {...control("topic")}>
          {TOPICS.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </Field>
      <Field name="message" label="Message" error={errors.message} wide>
        <textarea {...control("message")} rows={5} />
      </Field>

      <div className="sm:col-span-2">
        <button type="submit" className="button button-main">
          <Mail aria-hidden className="size-5" />
          Write the email
        </button>
        <p className="mt-3 text-small text-text-2">Opens your email app with this filled in.</p>
        <p role="status" className="text-small">
          {sent ? `If nothing opened, write to ${SITE.email}.` : ""}
        </p>
      </div>
    </form>
  );
}

type FieldProps = {
  name: FieldName;
  label: string;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
};

function Field({ name, label, error, wide = false, children }: FieldProps) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={`contact-${name}`} className="text-small font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`contact-${name}-error`} className="text-small text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter an email I can reply to.";
  }
  if (values.message.trim().length < 10) errors.message = "Add a few words about the work.";
  return errors;
}

function buildMailto(values: FormValues): string {
  const subject = `${values.topic}: ${values.name.trim()}`;
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `About: ${values.topic}`,
    "",
    values.message.trim(),
  ].join("\n");
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default ContactForm;
