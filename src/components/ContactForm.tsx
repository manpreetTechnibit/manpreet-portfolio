"use client";

import { FormEvent, useState } from "react";

const fieldClass =
  "w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-paper outline-none placeholder:text-paper/40 focus:border-copper";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setError(data.error ?? "The message could not be sent.");
        return;
      }

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setError("The message could not be sent. Please email directly.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative mt-8 grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-paper/80">
          Name
          <input
            name="name"
            required
            maxLength={120}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
            autoComplete="name"
          />
        </label>
        <label className="grid gap-2 text-sm text-paper/80">
          Email
          <input
            name="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
            autoComplete="email"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm text-paper/80">
        Message
        <textarea
          name="message"
          required
          maxLength={5000}
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={fieldClass}
        />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center justify-center rounded-full bg-copper px-6 text-sm font-medium text-ink transition hover:brightness-110 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        {status === "sent" ? (
          <p className="text-sm text-copper" role="status">
            Message sent.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm text-copper" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
