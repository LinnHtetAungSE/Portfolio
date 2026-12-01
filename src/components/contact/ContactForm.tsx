"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<{ state: "idle" | "sending" | "sent" | "failed"; message: string }>({
    state: "idle", message: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ state: "sending", message: "Sending your message…" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setStatus({ state: "failed", message: result?.error ?? "Your message couldn’t be sent. Please try again or email me directly." });
        return;
      }
      form.reset();
      setStatus({ state: "sent", message: "Message sent. Thanks for reaching out." });
    } catch {
      setStatus({ state: "failed", message: "Your message couldn’t be sent. Please try again or email me directly." });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="surface contact-form">
      <h2>Send a message</h2>
      <div className="field-pair">
        <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>Message<textarea name="message" rows={6} maxLength={4000} required /></label>
      <div className="contact-trap" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button className="action action-primary" type="submit" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="form-status" data-state={status.state}>{status.message}</p>
    </form>
  );
}
