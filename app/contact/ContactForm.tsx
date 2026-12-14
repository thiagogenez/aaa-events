"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import s from "./contact.module.css";

const TOPICS = ["Suggestion", "Artist suggestion", "Event idea", "Other"] as const;

// Prototype: the form validates in the browser and stops there. Delivery (a Worker with
// Turnstile, rate limits and Brevo, as on AAA Artists) comes with the production build.
export function ContactForm() {
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [sent, setSent] = useState(false);
  const status = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (sent) status.current?.focus();
  }, [sent]);

  return (
    <>
      <div ref={status} className={s.done} role="status" tabIndex={-1} hidden={!sent}>
        <p className={s.doneTitle}>Thanks. This is a prototype, so nothing was sent.</p>
        <button
          type="button"
          className={s.ghost}
          onClick={() => {
            flushSync(() => setSent(false));
            first.current?.focus();
          }}
        >
          Back to the form
        </button>
      </div>
      {/* POST, so a submit before the script loads never puts the message in a URL */}
      <form
        method="post"
        className={s.form}
        hidden={sent}
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
      <label className={s.field}>
        <span className="label">Name</span>
        <input ref={first} name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label className={s.field}>
        <span className="label">Email</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <fieldset className={s.topics}>
        <legend className="label">What is it about?</legend>
        {TOPICS.map((t) => (
          <label key={t} className={s.topic}>
            <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} />
            <span>{t}</span>
          </label>
        ))}
      </fieldset>
      {topic === "Artist suggestion" && (
        <label className={s.field}>
          <span className="label">
            Artist name or link <small>optional</small>
          </span>
          <input name="artist" maxLength={300} placeholder="Name, RA or SoundCloud link" />
        </label>
      )}
      <label className={`${s.field} ${s.wide}`}>
        <span className="label">Message</span>
        <textarea name="message" required minLength={10} maxLength={3000} rows={7} />
      </label>
      <p className={s.privacy}>
        We use what you send only to read and answer your message. See our <a href="/privacy">privacy notice</a>.
      </p>
      <button type="submit" className={s.cta}>
        Send message
      </button>
      </form>
    </>
  );
}
