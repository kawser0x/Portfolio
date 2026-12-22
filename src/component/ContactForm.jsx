"use client";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
const fields = [
  ["name", "Name", 100],
  ["email", "Email", 254],
  ["subject", "Subject", 200],
  ["message", "Message", 5000],
];
export default function ContactForm({ configured, email }) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (Object.values(values).some((v) => !v.trim())) {
      setStatus({ message: "Please complete all fields." });
      return;
    }
    const draft =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent(values.subject) +
      "&body=" +
      encodeURIComponent(
        values.message + "\n\n" + values.name + "\n" + values.email,
      );
    if (!configured) {
      window.location.href = draft;
      setStatus({
        message:
          "Send the draft from your email app. If it didn’t open, email " +
          email +
          " directly.",
        info: true,
      });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (res.ok && data.success === true) {
        form.reset();
        setStatus({ info: true, message: data.message });
      } else
        setStatus({
          message: data.message || "Unable to send your message.",
          draft,
        });
    } catch {
      setStatus({
        message:
          "We couldn’t confirm submission. Please check your connection.",
        draft,
      });
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} onChange={() => setStatus(null)}>
      {fields.map(([name, label, length]) => (
        <label key={name}>
          {label}
          {name === "message" ? (
            <textarea
              rows="4"
              required
              name={name}
              maxLength={length}
              disabled={busy}
            />
          ) : (
            <input
              type={name === "email" ? "email" : "text"}
              autoComplete={name === "subject" ? "off" : name}
              name={name}
              maxLength={length}
              required
              disabled={busy}
            />
          )}
        </label>
      ))}
      {!configured && (
        <small>This opens your email app with a draft ready to send.</small>
      )}
      <button className="button" disabled={busy}>
        {busy ? "Sending…" : configured ? "Send message" : "Open email draft"}
        <FiArrowUpRight />
      </button>
      {status && (
        <p role={status.info ? "status" : "alert"}>
          {status.message}{" "}
          {status.draft && (
            <a className="text-link" href={status.draft}>
              Open email draft
            </a>
          )}
        </p>
      )}
    </form>
  );
}
