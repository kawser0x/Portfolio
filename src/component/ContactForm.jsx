"use client";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
const fields = [
  ["name", "Name", 100],
  ["email", "Email", 254],
  ["subject", "Subject", 200],
  ["message", "Message", 5000],
];
export default function ContactForm({ accessKey, email }) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.has("botcheck")) return;
    const values = Object.fromEntries(
      fields.map(([name]) => [name, String(data.get(name) ?? "").trim()]),
    );
    if (Object.values(values).some((v) => !v.trim())) {
      setStatus({ message: "Please complete all fields." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setStatus({ message: "Please enter a valid email address." });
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
    if (!accessKey) {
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
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          ...values,
          access_key: accessKey,
          from_name: "Kawser Portfolio",
        }),
      });
      const result = await res.json();
      if (res.ok && result.success === true) {
        form.reset();
        setStatus({ info: true, message: "Thank you! Your message was submitted." });
      } else
        setStatus({
          message: "Unable to send your message. Please try again or use email.",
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
    <form method="post" onSubmit={submit} onChange={() => setStatus(null)}>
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
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
      {!accessKey && (
        <small>This opens your email app with a draft ready to send.</small>
      )}
      <button className="button" disabled={busy}>
        {busy ? "Sending…" : accessKey ? "Send message" : "Open email draft"}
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
