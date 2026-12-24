"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import styles from "./ProposalForm.module.css";

/* -----------------------------------------------------------------------------
   ProposalForm — shared by /corporate and /popup.

   UI + client-side validation ONLY. No network call is made.
   See the submit handler for the single GHL wiring point.
   -------------------------------------------------------------------------- */

export type ProposalVariant = "corporate" | "popup";

type FieldName =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "eventDate"
  | "company"
  | "budget"
  | "hours";

type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;
type Touched = Partial<Record<FieldName, boolean>>;

const FIELD_ORDER: FieldName[] = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "eventDate",
  "company",
  "budget",
  "hours",
];

const EMPTY: Values = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  eventDate: "",
  company: "",
  budget: "",
  hours: "",
};

/* Budget bands are contractual — these four strings, exactly. */
const BUDGET_OPTIONS = [
  "Under $2,500",
  "$2,500–$4,999",
  "$5,000–$6,899",
  "$6,900+",
] as const;

const HOURS_OPTIONS = ["2", "4", "6"] as const;

const COPY: Record<
  ProposalVariant,
  {
    source: string;
    eyebrow: string;
    heading: string;
    lede: string;
    nameLabels: { first: string; last: string; email: string; phone: string };
    companyLabel: string;
    companyHint: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
    steps: string[];
  }
> = {
  corporate: {
    source: "premium event",
    eyebrow: "Request a proposal",
    heading: "Tell us about the event",
    lede: "Eight questions. Carmen reads every one of them herself, and you'll hear back with a scoped proposal rather than a price list.",
    nameLabels: {
      first: "Event Planner First Name",
      last: "Event Planner Last Name",
      email: "Event Planner Email",
      phone: "Event Planner Phone",
    },
    companyLabel: "Company Name",
    companyHint: "Organisation, municipality, campus or association.",
    submitLabel: "Request an Event Proposal",
    successTitle: "Request received",
    successBody:
      "Your details are with Carmen. Nothing else is needed from you right now.",
    steps: [
      "Carmen reviews the date, the site and the headcount",
      "You get a scoped proposal — not an hourly quote",
      "A discovery call to lock the run of show",
    ],
  },
  popup: {
    source: "pop-up skate",
    eyebrow: "Book the booth",
    heading: "Let's get the skates to you",
    lede: "Tell us where, when and how long. If your surface works, we'll say so straight away — and if it doesn't, we'll tell you that too.",
    nameLabels: {
      first: "First Name",
      last: "Last Name",
      email: "Email",
      phone: "Phone",
    },
    companyLabel: "Company Name",
    companyHint: "Church, school, HOA, or the name on the invitation.",
    submitLabel: "Request an Event Proposal",
    successTitle: "You're on the list",
    successBody:
      "We've got your request. Carmen will come back to you about the date and the surface.",
    steps: [
      "We check the date against the calendar",
      "We confirm your surface is skate-ready",
      "A short call, then your booth is booked",
    ],
  },
};

function todayISO(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function validate(name: FieldName, value: string, copy: (typeof COPY)[ProposalVariant]): string | undefined {
  const v = value.trim();

  switch (name) {
    case "firstName":
      if (!v) return `${copy.nameLabels.first} is required.`;
      if (v.length < 2) return "Please enter at least 2 characters.";
      return undefined;

    case "lastName":
      if (!v) return `${copy.nameLabels.last} is required.`;
      if (v.length < 2) return "Please enter at least 2 characters.";
      return undefined;

    case "email":
      if (!v) return "An email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v))
        return "That doesn't look like a complete email address.";
      return undefined;

    case "phone": {
      if (!v) return "A phone number is required.";
      const digits = v.replace(/\D/g, "");
      if (digits.length === 11 && digits.startsWith("1")) return undefined;
      if (digits.length !== 10)
        return "Enter a 10-digit US phone number, e.g. (704) 555-0142.";
      return undefined;
    }

    case "eventDate": {
      if (!v) return "Pick the date you have in mind.";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return "Use the date picker to choose a date.";
      if (v < todayISO()) return "That date has already passed — pick a future date.";
      return undefined;
    }

    case "company":
      if (!v) return `${copy.companyLabel} is required.`;
      return undefined;

    case "budget":
      if (!v) return "Choose the band closest to your budget.";
      return undefined;

    case "hours":
      if (!v) return "Choose how long you want us on site.";
      return undefined;

    default:
      return undefined;
  }
}

export default function ProposalForm({ variant }: { variant: ProposalVariant }) {
  const copy = COPY[variant];
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Touched>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const summaryRef = useRef<HTMLParagraphElement | null>(null);
  const successRef = useRef<HTMLHeadingElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const [summaryVisible, setSummaryVisible] = useState(false);

  /* Move focus so a screen reader lands on the confirmation, not the top of the page. */
  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  useEffect(() => {
    if (summaryVisible) summaryRef.current?.focus();
  }, [summaryVisible]);

  const onChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const name = e.target.name as FieldName;
      const value = e.target.value;
      setValues((prev) => ({ ...prev, [name]: value }));
      /* Only clear errors while typing — never introduce one mid-keystroke. */
      setErrors((prev) => {
        if (!prev[name]) return prev;
        const next = validate(name, value, copy);
        if (next) return prev;
        const copyErrors = { ...prev };
        delete copyErrors[name];
        return copyErrors;
      });
    },
    [copy],
  );

  const onBlur = useCallback(
    (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
      const name = e.target.name as FieldName;
      setTouched((prev) => ({ ...prev, [name]: true }));
      const message = validate(name, e.target.value, copy);
      setErrors((prev) => {
        const next = { ...prev };
        if (message) next[name] = message;
        else delete next[name];
        return next;
      });
    },
    [copy],
  );

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;

    const found: Errors = {};
    for (const name of FIELD_ORDER) {
      const message = validate(name, values[name], copy);
      if (message) found[name] = message;
    }

    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])) as Touched);
    setErrors(found);

    const firstBad = FIELD_ORDER.find((f) => found[f]);
    if (firstBad) {
      setSummaryVisible(true);
      formRef.current
        ?.querySelector<HTMLElement>(`#${uid}-${firstBad}`)
        ?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    setSummaryVisible(false);
    setBusy(true);

    /* ---------------------------------------------------------------------
       GHL: wire endpoint here

       `payload` below is the exact shape the GoHighLevel form expects,
       including the hidden `source` field ("premium event" | "pop-up skate").

       Routing intent, per the client's Lead Routing spec:
         • budget === "Under $2,500"  → tag Unqualified, send the polite
           decline email, CC Carmen, and do NOT surface a calendar link.
         • every other band           → create the contact/opportunity, then
           redirect to the existing GHL discovery-call calendar.
       Both branches tag the contact with its form source and budget band.
       Until that is wired, we only show the inline success state below.
       ------------------------------------------------------------------ */
    const payload = { ...values, source: copy.source };
    void payload;

    window.setTimeout(() => {
      setBusy(false);
      setSent(true);
    }, 650);
  }

  const describedBy = (name: FieldName, hint?: boolean) =>
    [hint ? `${uid}-${name}-hint` : null, errors[name] && touched[name] ? `${uid}-${name}-err` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const invalid = (name: FieldName) => Boolean(errors[name] && touched[name]);

  const fieldClass = (name: FieldName) =>
    [styles.field, invalid(name) ? styles.fieldBad : ""].filter(Boolean).join(" ");

  if (sent) {
    return (
      <div className={styles.doneWrap} data-variant={variant}>
        <div className={styles.done}>
          <span className={styles.doneMark} aria-hidden="true" />
          <h3 className={styles.doneTitle} ref={successRef} tabIndex={-1}>
            {copy.successTitle}
          </h3>
          <p className={styles.doneBody}>{copy.successBody}</p>
          <ol className={styles.doneSteps}>
            {copy.steps.map((step, i) => (
              <li key={step}>
                <span className={styles.doneStepNum}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className={styles.doneMeta}>
            Reference&nbsp;
            <span data-numeric>
              SWB-{variant === "corporate" ? "CC" : "PU"}-
              {new Date().getFullYear()}
            </span>
            &nbsp;·&nbsp;Nothing was charged. No card was taken.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrap} data-variant={variant}>
      <div className={styles.head}>
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className={styles.heading}>{copy.heading}</h2>
        <p className={styles.lede}>{copy.lede}</p>
      </div>

      <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
        <input type="hidden" name="source" value={copy.source} readOnly />

        <p
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className={styles.summary}
          hidden={!summaryVisible}
        >
          {summaryVisible
            ? `${Object.keys(errors).length} field${
                Object.keys(errors).length === 1 ? "" : "s"
              } need${Object.keys(errors).length === 1 ? "s" : ""} your attention before we can send this.`
            : ""}
        </p>

        <div className={styles.grid}>
          {/* ---- first name ---- */}
          <div className={fieldClass("firstName")}>
            <label htmlFor={`${uid}-firstName`}>{copy.nameLabels.first}</label>
            <input
              id={`${uid}-firstName`}
              name="firstName"
              type="text"
              value={values.firstName}
              onChange={onChange}
              onBlur={onBlur}
              autoComplete="given-name"
              autoCapitalize="words"
              aria-invalid={invalid("firstName")}
              aria-describedby={describedBy("firstName")}
            />
            {invalid("firstName") && (
              <p className={styles.err} id={`${uid}-firstName-err`}>
                {errors.firstName}
              </p>
            )}
          </div>

          {/* ---- last name ---- */}
          <div className={fieldClass("lastName")}>
            <label htmlFor={`${uid}-lastName`}>{copy.nameLabels.last}</label>
            <input
              id={`${uid}-lastName`}
              name="lastName"
              type="text"
              value={values.lastName}
              onChange={onChange}
              onBlur={onBlur}
              autoComplete="family-name"
              autoCapitalize="words"
              aria-invalid={invalid("lastName")}
              aria-describedby={describedBy("lastName")}
            />
            {invalid("lastName") && (
              <p className={styles.err} id={`${uid}-lastName-err`}>
                {errors.lastName}
              </p>
            )}
          </div>

          {/* ---- email ---- */}
          <div className={fieldClass("email")}>
            <label htmlFor={`${uid}-email`}>{copy.nameLabels.email}</label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              inputMode="email"
              value={values.email}
              onChange={onChange}
              onBlur={onBlur}
              autoComplete="email"
              autoCapitalize="off"
              spellCheck={false}
              aria-invalid={invalid("email")}
              aria-describedby={describedBy("email")}
            />
            {invalid("email") && (
              <p className={styles.err} id={`${uid}-email-err`}>
                {errors.email}
              </p>
            )}
          </div>

          {/* ---- phone ---- */}
          <div className={fieldClass("phone")}>
            <label htmlFor={`${uid}-phone`}>{copy.nameLabels.phone}</label>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              value={values.phone}
              onChange={onChange}
              onBlur={onBlur}
              autoComplete="tel"
              aria-invalid={invalid("phone")}
              aria-describedby={describedBy("phone", true)}
            />
            <p className={styles.hint} id={`${uid}-phone-hint`}>
              US number — area code first.
            </p>
            {invalid("phone") && (
              <p className={styles.err} id={`${uid}-phone-err`}>
                {errors.phone}
              </p>
            )}
          </div>

          {/* ---- date ---- */}
          <div className={fieldClass("eventDate")}>
            <label htmlFor={`${uid}-eventDate`}>Preferred Event Date</label>
            <input
              id={`${uid}-eventDate`}
              name="eventDate"
              type="date"
              min={todayISO()}
              value={values.eventDate}
              onChange={onChange}
              onBlur={onBlur}
              autoComplete="off"
              aria-invalid={invalid("eventDate")}
              aria-describedby={describedBy("eventDate", true)}
            />
            <p className={styles.hint} id={`${uid}-eventDate-hint`}>
              Not fixed yet? Give us your best guess.
            </p>
            {invalid("eventDate") && (
              <p className={styles.err} id={`${uid}-eventDate-err`}>
                {errors.eventDate}
              </p>
            )}
          </div>

          {/* ---- company ---- */}
          <div className={fieldClass("company")}>
            <label htmlFor={`${uid}-company`}>{copy.companyLabel}</label>
            <input
              id={`${uid}-company`}
              name="company"
              type="text"
              value={values.company}
              onChange={onChange}
              onBlur={onBlur}
              autoComplete="organization"
              aria-invalid={invalid("company")}
              aria-describedby={describedBy("company", true)}
            />
            <p className={styles.hint} id={`${uid}-company-hint`}>
              {copy.companyHint}
            </p>
            {invalid("company") && (
              <p className={styles.err} id={`${uid}-company-err`}>
                {errors.company}
              </p>
            )}
          </div>

          {/* ---- budget ---- */}
          <div className={fieldClass("budget")}>
            <label htmlFor={`${uid}-budget`}>Budget for the Event</label>
            <div className={styles.selectShell}>
              <select
                id={`${uid}-budget`}
                name="budget"
                value={values.budget}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={invalid("budget")}
                aria-describedby={describedBy("budget")}
              >
                <option value="">Select a range</option>
                {BUDGET_OPTIONS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
              <span className={styles.caret} aria-hidden="true" />
            </div>
            {invalid("budget") && (
              <p className={styles.err} id={`${uid}-budget-err`}>
                {errors.budget}
              </p>
            )}
          </div>

          {/* ---- hours ---- */}
          <div className={fieldClass("hours")}>
            <label htmlFor={`${uid}-hours`}>How Many Hours?</label>
            <div className={styles.selectShell}>
              <select
                id={`${uid}-hours`}
                name="hours"
                value={values.hours}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={invalid("hours")}
                aria-describedby={describedBy("hours")}
              >
                <option value="">Select a length</option>
                {HOURS_OPTIONS.map((h) => (
                  <option key={h} value={h}>
                    {h} hours
                  </option>
                ))}
              </select>
              <span className={styles.caret} aria-hidden="true" />
            </div>
            {invalid("hours") && (
              <p className={styles.err} id={`${uid}-hours-err`}>
                {errors.hours}
              </p>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="submit"
            className={`btn btn--primary ${styles.submit}`}
            disabled={busy}
            aria-busy={busy}
          >
            {busy ? "Sending…" : copy.submitLabel}
          </button>
          <p className={styles.actionsNote}>
            No obligation, no deposit at this stage. Pricing is talked through on
            the call, not quoted by email.
          </p>
        </div>
      </form>
    </div>
  );
}
