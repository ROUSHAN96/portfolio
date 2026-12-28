"use client";
import React, { useState } from "react";
import { CircleAlert, CircleCheck, Copy, Check, LoaderCircle, Mail, MapPin, Send } from "lucide-react";
import { PROFILE, SOCIALS } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "./ui";

// Web3Forms access keys are designed to be public (they only allow sending to the owner's inbox).
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "554bb72f-56fa-4b59-8fe9-9d912e21908e";

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-foreground placeholder:text-muted/70 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15";

const Field = ({ id, label, children }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
      {label}
    </label>
    {children}
  </div>
);

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setMessage("");

    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New message from your portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Something went wrong.");
      setStatus("success");
      setMessage("Thanks for reaching out! I'll get back to you soon.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(`Your message could not be sent (${error.message}). Please try again or email me directly.`);
    }
  };

  const isSending = status === "sending";

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something together"
        description="Have an opportunity, a project in mind, or just want to say hello? My inbox is always open."
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Info */}
        <Reveal className="card relative flex flex-col overflow-hidden p-7 sm:p-9">
          <span
            aria-hidden="true"
            className="absolute -top-24 -left-24 h-60 w-60 rounded-full bg-gradient-to-br from-accent/30 to-accent-2/30 blur-3xl"
          />
          <div className="relative">
            <h3 className="text-2xl font-bold">Get in touch</h3>
            <p className="mt-2 text-muted">
              I&apos;m open to software engineering roles, internships and freelance projects.
            </p>

            <ul className="mt-8 space-y-4">
              <li>
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium tracking-wide text-muted uppercase">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate font-medium hover:text-accent"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    title={copied ? "Copied!" : "Copy"}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted transition hover:border-accent hover:text-accent"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium tracking-wide text-muted uppercase">Location</p>
                  <p className="font-medium">{PROFILE.location}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="relative mt-auto pt-10">
            <p className="mb-3 text-sm font-medium text-muted">Find me online</p>
            <ul className="flex flex-wrap gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.1} className="card p-7 sm:p-9">
          <form onSubmit={onSubmit} className="space-y-5">
            {/* Honeypot field to filter out spam bots */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="contact-name" label="Name">
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  className={inputClass}
                />
              </Field>
              <Field id="contact-email" label="Email">
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className={inputClass}
                />
              </Field>
            </div>
            <Field id="contact-message" label="Message">
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                placeholder="Tell me about your project or opportunity…"
                required
                className={`${inputClass} resize-y`}
              />
            </Field>

            <button
              type="submit"
              disabled={isSending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
            >
              {isSending ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> Sending…
                </>
              ) : (
                <>
                  Send Message <Send size={18} aria-hidden="true" />
                </>
              )}
            </button>

            <div role="status" aria-live="polite">
              {message && (
                <p
                  className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
                  }`}
                >
                  {status === "success" ? (
                    <CircleCheck size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <CircleAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  {message}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;
