"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, X, Send, CheckCircle2 } from "lucide-react";

export function HumanChatWidget() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not send message.");
        return;
      }
      setStatus("sent");
      setFeedback(data.message || "Sent! We'll reply soon.");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Blakcofi"
          className="card-framed w-[calc(100vw-2.5rem)] sm:w-88 rounded-2xl bg-[var(--bg-surface)] overflow-hidden text-left"
        >
          {/* Header */}
          <div className="bg-[var(--bg-ink)] text-[var(--text-on-dark)] px-4 py-3.5 flex items-center justify-between gap-3">
            <div>
              <div className="font-bold text-sm">Real humans at Blakcofi</div>
              <div className="text-xs text-[var(--text-on-dark-muted)]">
                India &amp; Global CRO · Typically replies fast
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-1 rounded-full hover:bg-[var(--bg-ink-elevated)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3">
            {status === "sent" ? (
              <div className="p-3.5 rounded-xl bg-[var(--bg-mint)] border border-[var(--status-lift)] text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-[var(--status-lift)]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Message received</span>
                </div>
                <p className="text-[var(--text-primary)]">{feedback}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div>
                  <label htmlFor="chat-email" className="block text-xs font-bold mb-1">
                    Your Email
                  </label>
                  <input
                    id="chat-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="chat-phone" className="block text-xs font-bold mb-1">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="chat-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210 or +1 ..."
                    className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="chat-msg" className="block text-xs font-bold mb-1">
                    Short Note
                  </label>
                  <textarea
                    id="chat-msg"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your store URL or a quick note..."
                    className="w-full px-3 py-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-canvas)] text-xs resize-none"
                  />
                </div>
                {status === "error" && (
                  <p className="text-xs font-semibold text-[var(--accent)]" role="alert">
                    {feedback}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-offset w-full py-2 px-3 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{status === "sending" ? "Sending..." : "Send to a Human"}</span>
                </button>
              </form>
            )}

            <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs">
              <Link
                href="/free-teardown"
                onClick={() => setOpen(false)}
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                Free Section Redesign
              </Link>
              <Link
                href="/book"
                onClick={() => setOpen(false)}
                className="font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Book 15-min Call
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Floating Pill Button (Oddit-Matched Bottom-Right) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="We're humans, let's chat"
        className="btn-offset px-4 py-2.5 rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-bold inline-flex items-center gap-2"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>We&apos;re humans, let&apos;s chat!</span>
      </button>
    </div>
  );
}
