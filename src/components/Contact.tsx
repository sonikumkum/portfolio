"use client";

import { Check, Copy, Github, Linkedin, Mail, MapPin, Send, X } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

type Notice = { kind: "success" | "error"; message: string } | null;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(null), 6000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setNotice({ kind: "error", message: "Could not copy email. Please copy it manually." });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    const form = event.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setNotice({
        kind: "error",
        message: "Contact form is not configured yet. Please email me directly.",
      });
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData(form);
      formData.append("access_key", accessKey);
      formData.append("from_name", portfolio.name);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result: { success?: boolean; message?: string } = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "The message could not be sent.");
      }

      form.reset();
      setNotice({ kind: "success", message: "Message sent. Thanks for reaching out!" });
    } catch (error) {
      setNotice({
        kind: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section-shell section-padding scroll-mt-24" id="contact">
      <ScrollReveal className="section-heading">
        <p className="eyebrow">Let’s connect</p>
        <h2 className="section-title">Have something in mind?</h2>
        <p className="section-description">
          Let’s talk about software, ideas, or opportunities to work together.
        </p>
      </ScrollReveal>
      <div className="mt-12 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="surface-card p-7 sm:p-8">
          <h3 className="text-lg font-semibold text-white">Contact details</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Prefer a direct line? Reach out through any of these.
          </p>
          <div className="mt-7 space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="shrink-0 text-violet-300" size={18} />
                <a className="truncate text-sm text-slate-300 hover:text-white" href={`mailto:${portfolio.email}`}>
                  {portfolio.email}
                </a>
              </div>
              <button
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="shrink-0 text-slate-400 transition hover:text-white"
                onClick={copyEmail}
                type="button"
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
              </button>
            </div>
            <a
              className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-sm text-slate-300 hover:text-white"
              href={portfolio.links.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              <Linkedin className="text-violet-300" size={18} /> LinkedIn profile
            </a>
            <a
              className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-sm text-slate-300 hover:text-white"
              href={portfolio.links.github}
              rel="noreferrer"
              target="_blank"
            >
              <Github className="text-violet-300" size={18} /> GitHub profile
            </a>
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 text-sm text-slate-300">
              <MapPin className="text-violet-300" size={18} /> {portfolio.location}
            </div>
          </div>
        </aside>
        <form className="surface-card space-y-5 p-7 sm:p-8" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="form-label">
              Name
              <input autoComplete="name" className="form-input" name="name" placeholder="Your name" required />
            </label>
            <label className="form-label">
              Email
              <input
                autoComplete="email"
                className="form-input"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
          </div>
          <label className="form-label">
            Subject
            <input className="form-input" name="subject" placeholder="What would you like to discuss?" required />
          </label>
          <label className="form-label">
            Message
            <textarea
              className="form-input min-h-36 resize-y"
              name="message"
              placeholder="A few details about your message..."
              required
              rows={5}
            />
          </label>
          <button className="button-primary" disabled={loading} type="submit">
            <Send size={16} /> {loading ? "Sending..." : "Send message"}
          </button>
        </form>
      </div>
      {notice && (
        <div
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-[60] flex max-w-[calc(100%-2.5rem)] items-center gap-4 rounded-xl border px-4 py-3 text-sm shadow-xl ${
            notice.kind === "error"
              ? "border-rose-400/20 bg-[#1a1117] text-rose-200"
              : "border-emerald-400/20 bg-[#0f1916] text-emerald-200"
          }`}
          role="status"
        >
          <span>{notice.message}</span>
          <button
            aria-label="Dismiss notification"
            className="shrink-0 opacity-70 transition hover:opacity-100"
            onClick={() => setNotice(null)}
            type="button"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
