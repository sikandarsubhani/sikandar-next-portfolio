"use client";

import { useState } from "react";
import { SITE } from "@/data/site";

type FieldName = "name" | "email" | "project" | "budget" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL: FormValues = { name: "", email: "", project: "", budget: "", message: "" };

const FIELDS: Array<{ name: FieldName; label: string; type?: string; multiline?: boolean }> = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email", type: "email" },
  { name: "project", label: "What are you building?" },
  { name: "budget", label: "Budget or timeline (optional)" },
  { name: "message", label: "Message", multiline: true },
];

function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState<boolean>(false);

  function onChange(name: FieldName, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    window.location.href = buildMailto(values);
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6 rounded-3xl bg-char p-6 md:p-10"
    >
      {FIELDS.map((field) => {
        const id = `contact-${field.name}`;
        const error = errors[field.name];
        const shared = {
          id,
          name: field.name,
          value: values[field.name],
          onChange: (
            e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
          ) => onChange(field.name, e.target.value),
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-error` : undefined,
          className:
            "w-full border-0 border-b bg-transparent pt-1 pb-3 text-xl font-medium text-paper outline-none focus-visible:outline-none transition-colors duration-150 focus:border-signal focus:border-b-[3px] " +
            (error ? "border-signal" : "border-paper/35"),
        };
        return (
          <div key={field.name} className="flex flex-col gap-2">
            <label htmlFor={id} className="font-mono text-[13px] text-paper/65">
              {field.label}
            </label>
            {field.multiline ? (
              <textarea {...shared} rows={3} className={`${shared.className} resize-none`} />
            ) : (
              <input {...shared} type={field.type ?? "text"} autoComplete={autoFor(field.name)} />
            )}
            {error ? (
              <p id={`${id}-error`} className="font-mono text-[13px] text-signal">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      <div className="flex flex-col gap-3">
        <button
          type="submit"
          className="w-fit cursor-pointer rounded-full bg-signal px-10 py-5 text-lg font-semibold text-ink transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
        >
          Send message
        </button>
        <p role="status" className="min-h-5 font-mono text-[13px] text-paper/65">
          {sent
            ? `Opening your email app. If nothing opens, write to ${SITE.email}.`
            : ""}
        </p>
      </div>
    </form>
  );
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter an email I can reply to.";
  }
  if (!values.project.trim()) errors.project = "Say what you are building.";
  if (values.message.trim().length < 10) errors.message = "Add a few words about the work.";
  return errors;
}

function autoFor(name: FieldName): string | undefined {
  if (name === "name") return "name";
  if (name === "email") return "email";
  return undefined;
}

function buildMailto(values: FormValues): string {
  const subject = `Portfolio enquiry from ${values.name.trim()}`;
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Building: ${values.project.trim()}`,
    values.budget.trim() ? `Budget or timeline: ${values.budget.trim()}` : "",
    "",
    values.message.trim(),
  ]
    .filter((line, i) => line !== "" || i === 4)
    .join("\n");
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default ContactForm;
