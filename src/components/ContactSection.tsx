"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Github, Linkedin, Mail, Send } from "lucide-react";
import { SERVICE_TYPES } from "@/lib/validation";
import { SectionHeading } from "@/components/SectionHeading";

interface ContactSectionProps {
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  serviceType: string;
  message: string;
  website: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  serviceType: SERVICE_TYPES[0],
  message: "",
  website: "",
};

export function ContactSection({ email, githubUrl, linkedinUrl }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error || "Please check your submission and try again.");
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        return;
      }

      setSuccessMessage(data.message);
      setForm(INITIAL_FORM);
    } catch {
      setErrorMessage("Network error while sending your message. Please try emailing directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Start a Conversation"
          description="Send an inquiry for internships, junior developer roles, or web development projects. Submissions are validated and stored directly in the database."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-sm font-semibold text-white">Direct Channels</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Prefer reaching out directly? Connect via email, LinkedIn, or GitHub.
              </p>

              <div className="mt-5 space-y-3 text-sm">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-slate-200 transition-colors hover:border-slate-700 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand-500" />
                  <span>{email}</span>
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-slate-200 transition-colors hover:border-slate-700 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-brand-500" />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-slate-200 transition-colors hover:border-slate-700 hover:text-white"
                >
                  <Github className="h-4 w-4 text-brand-500" />
                  <span>GitHub Repositories</span>
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 lg:col-span-7"
          >
            {/* Hidden anti-spam honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-slate-300">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none"
                />
                {fieldErrors.name?.[0] && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.name[0]}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none"
                />
                {fieldErrors.email?.[0] && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.email[0]}</p>
                )}
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="serviceType" className="block text-xs font-medium text-slate-300">
                  Inquiry Type
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  value={form.serviceType}
                  onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-brand-500 focus:outline-none"
                >
                  {SERVICE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project or role inquiry"
                  className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none"
                />
                {fieldErrors.subject?.[0] && (
                  <p className="mt-1 text-xs text-rose-400">{fieldErrors.subject[0]}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="block text-xs font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share details about your project, role, or timeline..."
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none"
              />
              {fieldErrors.message?.[0] && (
                <p className="mt-1 text-xs text-rose-400">{fieldErrors.message[0]}</p>
              )}
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
              >
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Sending..." : "Send Inquiry"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
