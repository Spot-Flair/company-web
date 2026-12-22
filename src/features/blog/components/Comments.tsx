"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/Icons";
import Field from "@/components/ui/Field";
import "@/features/blog/components/Comments.css";

/** Reply form. Nothing is sent until a backend is connected. */
export default function Comments() {
  const [note, setNote] = useState("");
  const name = useRef<HTMLInputElement>(null);

  return (
    <section className="cm" aria-labelledby="cm-title">
      <h2 id="cm-title" className="cm-h">What do you think?</h2>
      <p className="muted cm-text">Please leave a reply. Your email address will not be published. Required fields are marked *</p>
      <form
        className="form-grid"
        onSubmit={(e) => {
          e.preventDefault();
          setNote("Comments aren't connected yet, so this wasn't sent.");
        }}
      >
        <Field ref={name} name="name" label="Your name" required autoComplete="name" />
        <Field name="email" type="email" label="Your email" required autoComplete="email" />
        <div className="form-wide">
          <Field name="message" label="Message" required multiline />
        </div>
        <div className="form-actions">
          <button type="submit" className="mono btn btn-brand">Post comment <ArrowRight /></button>
          <span role="status" className="mono muted">{note}</span>
        </div>
      </form>

    </section>
  );
}
