"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { cx } from "@/components/ui/primitives";
import {
  COUNTRIES,
  INTERESTS,
  LIMITS,
  TIMELINES,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
} from "@/lib/enquiry";

const INITIAL: EnquiryInput = {
  name: "",
  email: "",
  organization: "",
  role: "",
  country: "",
  interests: [],
  timeline: "",
  message: "",
  consent: false,
  website: "",
};

function newSubmissionId(): string {
  const c: Crypto = globalThis.crypto;
  if (typeof c.randomUUID === "function") return c.randomUUID();
  // RFC 4122 v4 fallback for browsers without randomUUID (e.g. non-HTTPS origins).
  const b = c.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

const FIELD_ORDER: (keyof EnquiryInput)[] = ["name", "email", "organization", "role", "country", "interests", "timeline", "message", "consent"];

/**
 * Contact enquiry form — validates client-side with `validateEnquiry` and
 * submits to `POST /api/enquiry`, which re-validates and stores the record in
 * Supabase (`enquiries` table).
 */
export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryInput>(INITIAL);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  /** One id per submission, reused across retries so the server can drop duplicates. */
  const submissionId = useRef<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;

  const update = <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // Edited content is a new submission; an unchanged retry keeps its id.
    submissionId.current = null;
    setSubmitted(false);
    setSubmitError(null);
    if (attempted) setErrors(validateEnquiry(next));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    setSubmitError(null);
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSubmitted(false);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    if (submitting) return;
    setSubmitting(true);
    submissionId.current ??= newSubmissionId();
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, submission_id: submissionId.current, source_page: window.location.pathname }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: EnquiryErrors };
      // Success only when the server confirms the database write.
      if (!res.ok || data.ok !== true) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(data.error ?? "Unable to submit your enquiry right now.");
        setSubmitted(false);
        return;
      }
      setSubmitted(true);
      submissionId.current = null;
      setValues(INITIAL);
      setAttempted(false);
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch {
      setSubmitError("We couldn't reach the server, so your enquiry was not sent. Check your connection and try again.");
      setSubmitted(false);
    } finally {
      setSubmitting(false);
    }
  };

  const errorList = FIELD_ORDER.filter((k) => errors[k]);
  const describedBy = (k: keyof EnquiryInput, hint?: boolean) =>
    [hint ? id(`${k}-hint`) : null, errors[k] ? id(`${k}-error`) : null].filter(Boolean).join(" ") || undefined;

  const input =
    "mt-2 block min-h-12 w-full rounded-sm border bg-white px-4 text-[0.9375rem] text-ink placeholder:text-ink-3 focus-visible:border-ink";
  const border = (k: keyof EnquiryInput) => (errors[k] ? "border-signal" : "border-rule-strong");
  const label = "block text-sm font-medium text-ink";

  const fieldError = (k: keyof EnquiryInput) =>
    errors[k] ? (
      <p id={id(`${k}-error`)} className="mt-2 flex gap-2 text-sm text-signal">
        <span aria-hidden="true">—</span>
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={id("form-note")} className="space-y-8">
      <p id={id("form-note")} className="sr-only">
        Enquiry form. Submitting sends your details to Proincite Consulting.
      </p>

      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="border-l-2 border-signal bg-signal-soft/50 p-5 focus:outline-none">
          <p className="font-medium text-ink">
            {errorList.length === 1 ? "There is 1 problem" : `There are ${errorList.length} problems`} with this form
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {errorList.map((k) => (
              <li key={k}>
                <a href={`#${id(k === "interests" ? "interests-0" : k)}`} className="text-signal underline underline-offset-4">
                  {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className={label}>
            Full name <span className="text-signal" aria-hidden="true">*</span>
          </label>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            maxLength={LIMITS.name + 20}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={cx(input, border("name"))}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className={label}>
            Work email <span className="text-signal" aria-hidden="true">*</span>
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-required="true"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={cx(input, border("email"))}
          />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor={id("organization")} className={label}>
            Organization <span className="text-signal" aria-hidden="true">*</span>
          </label>
          <input
            id={id("organization")}
            name="organization"
            autoComplete="organization"
            required
            aria-required="true"
            value={values.organization}
            onChange={(e) => update("organization", e.target.value)}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={describedBy("organization")}
            className={cx(input, border("organization"))}
          />
          {fieldError("organization")}
        </div>
        <div>
          <label htmlFor={id("role")} className={label}>
            Role <span className="font-normal text-ink-3">(optional)</span>
          </label>
          <input
            id={id("role")}
            name="role"
            autoComplete="organization-title"
            value={values.role}
            onChange={(e) => update("role", e.target.value)}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={describedBy("role")}
            className={cx(input, border("role"))}
          />
          {fieldError("role")}
        </div>
      </div>

      <fieldset aria-describedby={describedBy("country")}>
        <legend className={label}>
          Where are you based? <span className="text-signal" aria-hidden="true">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {COUNTRIES.map((c, i) => (
            <label
              key={c}
              className={cx(
                "inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full border px-4 text-[0.9375rem] has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal",
                errors.country ? "border-signal" : "border-rule-strong",
              )}
            >
              <input
                id={i === 0 ? id("country") : undefined}
                type="radio"
                name="country"
                value={c}
                checked={values.country === c}
                onChange={() => update("country", c)}
                className="sr-only"
              />
              {c}
            </label>
          ))}
        </div>
        {fieldError("country")}
      </fieldset>

      <fieldset aria-describedby={describedBy("interests")}>
        <legend className={label}>
          What can we help with? <span className="text-signal" aria-hidden="true">*</span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {INTERESTS.map((it, i) => {
            const checked = values.interests.includes(it);
            return (
              <label
                key={it}
                className={cx(
                  "flex min-h-12 cursor-pointer items-center gap-3 rounded-sm border bg-white px-4 text-[0.9375rem] has-[:checked]:border-ink",
                  errors.interests ? "border-signal" : "border-rule-strong",
                )}
              >
                <input
                  id={id(`interests-${i}`)}
                  type="checkbox"
                  name="interests"
                  value={it}
                  checked={checked}
                  onChange={() =>
                    update("interests", checked ? values.interests.filter((x) => x !== it) : [...values.interests, it])
                  }
                  className="size-[1.125rem] shrink-0 accent-[var(--color-ink)]"
                />
                {it}
              </label>
            );
          })}
        </div>
        {fieldError("interests")}
      </fieldset>

      <div className="sm:w-1/2">
        <label htmlFor={id("timeline")} className={label}>
          Timeline <span className="font-normal text-ink-3">(optional)</span>
        </label>
        <select
          id={id("timeline")}
          name="timeline"
          value={values.timeline}
          onChange={(e) => update("timeline", e.target.value)}
          aria-invalid={Boolean(errors.timeline)}
          aria-describedby={describedBy("timeline")}
          className={cx(input, border("timeline"))}
        >
          <option value="">Select…</option>
          {TIMELINES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {fieldError("timeline")}
      </div>

      <div>
        <label htmlFor={id("message")} className={label}>
          What have you been asked to demonstrate? <span className="text-signal" aria-hidden="true">*</span>
        </label>
        <p id={id("message-hint")} className="mt-1 text-sm text-ink-3">
          For example: the standard or regulation, who is asking, and any deadline. Please do not include confidential or
          personal data.
        </p>
        <textarea
          id={id("message")}
          name="message"
          rows={6}
          required
          aria-required="true"
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message", true)}
          className={cx(input, "py-3 leading-relaxed", border("message"))}
        />
        <div className="flex justify-between gap-4">
          {fieldError("message")}
          <p className="mt-2 ml-auto font-mono text-xs text-ink-3" aria-hidden="true">
            {values.message.trim().length}/{LIMITS.message}
          </p>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-2">
          <input
            id={id("consent")}
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => update("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("consent")}
            className="mt-0.5 size-[1.125rem] shrink-0 accent-[var(--color-ink)]"
          />
          <span>
            I agree that Proincite may use these details to respond to my enquiry, as described in the{" "}
            <Link href="/privacy" className="text-ink underline underline-offset-4">
              privacy notice
            </Link>
            . <span className="text-signal" aria-hidden="true">*</span>
          </span>
        </label>
        {fieldError("consent")}
      </div>

      <div className="flex flex-col gap-4 border-t border-rule pt-8 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 text-[0.9375rem] font-medium text-paper transition-colors hover:bg-signal disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending enquiry..." : "Send enquiry"}
        </button>
        <p className="text-sm text-ink-3">Your details are used solely to respond to this enquiry.</p>
      </div>

      {submitError && (
        <div role="alert" className="border-l-2 border-signal bg-signal-soft/50 p-4 text-sm text-ink">
          {submitError}
        </div>
      )}

      {submitted && (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="status"
          className="rounded-sm border border-verdigris bg-white p-6 focus:outline-none"
        >
          <p className="eyebrow text-verdigris">Enquiry received</p>
          <p className="mt-3 font-display text-xl">Thank you — your enquiry has been recorded.</p>
          <p className="mt-2 leading-relaxed text-ink-2">
            We have saved your details and will review your scope and timeline before following up.
          </p>
        </div>
      )}
    </form>
  );
}
