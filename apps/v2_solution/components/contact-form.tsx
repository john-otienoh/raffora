"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { contact } from "@/lib/site";
import { enquiryTypes, eventTypes } from "@/lib/enquiry";

// This form does not send anything to a Raffora server. On valid input it opens the visitor's own email app with a
// pre-filled draft addressed to the monitored inbox. Nothing is recorded as sent until the visitor sends the email.


const MESSAGE_LIMIT = 1500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Values = {
  name: string;
  email: string;
  enquiryType: string;
  organisation: string;
  role: string;
  phone: string;
  eventType: string;
  message: string;
  consent: boolean;
};

const emptyValues: Values = {
  name: "",
  email: "",
  enquiryType: "",
  organisation: "",
  role: "",
  phone: "",
  eventType: "",
  message: "",
  consent: false
};

type Errors = Partial<Record<keyof Values, string>>;

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your work email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter an email address in the form name@company.com.";
  if (!values.enquiryType) errors.enquiryType = "Choose the type of enquiry.";
  if (values.phone.trim() && !/^[+()\d\s-]{7,20}$/.test(values.phone.trim())) errors.phone = "Enter a phone number, or leave this blank.";
  if (!values.message.trim()) errors.message = "Tell us a little about your event or question.";
  else if (values.message.trim().length < 20) errors.message = "Add a little more detail, at least 20 characters.";
  else if (values.message.length > MESSAGE_LIMIT) errors.message = `Keep the message under ${MESSAGE_LIMIT} characters.`;
  if (!values.consent) errors.consent = "Confirm that we may reply to you using these details.";
  return errors;
}

function buildMailto(values: Values) {
  const subject = `${values.enquiryType}: ${values.name.trim()}${values.organisation.trim() ? `, ${values.organisation.trim()}` : ""}`;
  const lines = [
    `Name: ${values.name.trim()}`,
    `Work email: ${values.email.trim()}`,
    `Enquiry type: ${values.enquiryType}`,
    values.organisation.trim() ? `Organisation: ${values.organisation.trim()}` : null,
    values.role.trim() ? `Role: ${values.role.trim()}` : null,
    values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
    values.eventType ? `Event type: ${values.eventType}` : null,
    "",
    values.message.trim()
  ].filter((line): line is string => line !== null);
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [draftHref, setDraftHref] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();
  const summaryRef = useRef<HTMLDivElement>(null);

  const errorCount = Object.keys(errors).length;

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitted(false);
    if (Object.keys(nextErrors).length > 0) {
      setDraftHref(null);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const href = buildMailto(values);
    setDraftHref(href);
    setSubmitted(true);
    window.location.href = href;
  }

  const fieldProps = (key: keyof Values) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${formId}-${key}-error` : undefined
  });

  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate aria-labelledby={`${formId}-title`}>
      <h2 id={`${formId}-title`} className="enquiry-form__title">
        Send an enquiry by email
      </h2>
      <p className="enquiry-form__note">
        Fields marked required must be completed. Submitting opens a pre-filled email to {contact.email}. It does not send a message from this page.
      </p>

      {errorCount > 0 ? (
        <div ref={summaryRef} tabIndex={-1} className="form-summary" role="alert">
          <p>
            Please fix {errorCount === 1 ? "one field" : `${errorCount} fields`} before continuing.
          </p>
          <ul>
            {Object.entries(errors).map(([key, message]) =>
              message ? (
                <li key={key}>
                  <a href={`#${formId}-${key}`}>{message}</a>
                </li>
              ) : null
            )}
          </ul>
        </div>
      ) : null}

      <div className="form-grid">
        <div className="field">
          <label htmlFor={`${formId}-name`}>Name (required)</label>
          <input id={`${formId}-name`} name="name" autoComplete="name" value={values.name} onChange={(e) => update("name", e.target.value)} {...fieldProps("name")} />
          {errors.name ? <p id={`${formId}-name-error`} className="field-error">{errors.name}</p> : null}
        </div>

        <div className="field">
          <label htmlFor={`${formId}-email`}>Work email (required)</label>
          <input id={`${formId}-email`} name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={(e) => update("email", e.target.value)} {...fieldProps("email")} />
          {errors.email ? <p id={`${formId}-email-error`} className="field-error">{errors.email}</p> : null}
        </div>

        <div className="field">
          <label htmlFor={`${formId}-enquiryType`}>Type of enquiry (required)</label>
          <select id={`${formId}-enquiryType`} name="enquiryType" value={values.enquiryType} onChange={(e) => update("enquiryType", e.target.value)} {...fieldProps("enquiryType")}>
            <option value="">Choose one</option>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.enquiryType ? <p id={`${formId}-enquiryType-error`} className="field-error">{errors.enquiryType}</p> : null}
        </div>

        <div className="field">
          <label htmlFor={`${formId}-eventType`}>Event type (optional)</label>
          <select id={`${formId}-eventType`} name="eventType" value={values.eventType} onChange={(e) => update("eventType", e.target.value)}>
            <option value="">Choose one</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor={`${formId}-organisation`}>Organisation (optional)</label>
          <input id={`${formId}-organisation`} name="organisation" autoComplete="organization" value={values.organisation} onChange={(e) => update("organisation", e.target.value)} />
        </div>

        <div className="field">
          <label htmlFor={`${formId}-role`}>Your role (optional)</label>
          <input id={`${formId}-role`} name="role" autoComplete="organization-title" value={values.role} onChange={(e) => update("role", e.target.value)} />
        </div>

        <div className="field">
          <label htmlFor={`${formId}-phone`}>Phone number (optional)</label>
          <input id={`${formId}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={(e) => update("phone", e.target.value)} {...fieldProps("phone")} />
          {errors.phone ? <p id={`${formId}-phone-error`} className="field-error">{errors.phone}</p> : null}
        </div>

        <div className="field field--wide">
          <label htmlFor={`${formId}-message`}>
            Message (required). Tell us about your event or question.
          </label>
          <textarea id={`${formId}-message`} name="message" rows={6} maxLength={MESSAGE_LIMIT + 200} value={values.message} onChange={(e) => update("message", e.target.value)} {...fieldProps("message")} />
          <p className="field-hint">{values.message.length} of {MESSAGE_LIMIT} characters</p>
          {errors.message ? <p id={`${formId}-message-error`} className="field-error">{errors.message}</p> : null}
        </div>

        <div className="field field--wide">
          <label className="consent">
            <input type="checkbox" name="consent" checked={values.consent} onChange={(e) => update("consent", e.target.checked)} {...fieldProps("consent")} />
            <span>
              I agree that Raffora may reply to me using the details above, as described in the{" "}
              <Link href="/privacy/">privacy policy</Link>. (required)
            </span>
          </label>
          {errors.consent ? <p id={`${formId}-consent-error`} className="field-error">{errors.consent}</p> : null}
        </div>
      </div>

      <div className="enquiry-form__actions">
        <button type="submit" className="button button--primary">
          Prepare email enquiry
        </button>
        <p className="field-hint">We do not store this form. Your email app keeps the draft until you send it.</p>
      </div>

      <div className="form-status" aria-live="polite">
        {submitted && draftHref ? (
          <div className="form-status__success">
            <p>
              <strong>Your email draft is ready.</strong> Your email app should open with the enquiry addressed to {contact.email}. Check it and press send.
              Raffora has not received your enquiry until you send that email.
            </p>
            <p>
              If nothing opened, <a href={draftHref}>open the draft again</a>, or email {contact.email} directly.
            </p>
          </div>
        ) : null}
      </div>
    </form>
  );
}
