"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/Icons";
import { demoComments } from "@/features/blog/data";
import Field from "@/components/ui/Field";
import "@/features/blog/components/Comments.css";

/** Demo comment thread and reply form. Nothing is sent until a backend is connected. */
export default function Comments() {
  const [note, setNote] = useState("");
  const name = useRef<HTMLInputElement>(null);

  return (
    <section className="cm" aria-labelledby="cm-title" data-nosnippet>
      <h2 id="cm-title" className="cm-h">{demoComments.length} Comments</h2>
      <p className="mono muted cm-demo">Demo data — replace with real comments</p>
      <ul className="cm-list">
        {demoComments.map((c) => (
          <li key={c.name} className={c.reply ? "cm-item cm-reply" : "cm-item"} data-reveal>
            <span className="cm-avatar" aria-hidden="true">{c.name.slice(-1)}</span>
            <div>
              <p className="mono muted cm-date">{c.date}</p>
              <h3>{c.name}</h3>
              <p className="muted cm-text">{c.text}</p>
              <button type="button" className="mono cm-btn" onClick={() => name.current?.focus()}>Reply <ArrowRight /></button>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="cm-h">What do you think?</h2>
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
