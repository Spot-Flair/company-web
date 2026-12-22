"use client";

import { useState } from "react";
import Field from "@/components/ui/Field";
import { ArrowRight } from "@/components/ui/Icons";
import { site } from "@/data/site";

/** No backend yet: submitting tells the visitor to use email instead. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="form-grid"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <Field name="name" label="Your name" required autoComplete="name" />
      <Field name="company" label="Company name" autoComplete="organization" />
      <Field name="email" type="email" label="Email" required autoComplete="email" />
      <Field name="phone" type="tel" label="Phone" autoComplete="tel" />
      <div className="form-wide">
        <Field name="message" label="A few words about your project" required multiline />
      </div>
      <div className="form-actions">
        <button type="submit" className="mono btn btn-brand" disabled={sent}>
          Submit <ArrowRight />
        </button>
        {sent && (
          <span role="status" className="mono muted">
            The form isn&apos;t connected yet, so this wasn&apos;t sent. Please email {site.email}.
          </span>
        )}
      </div>
    </form>
  );
}
