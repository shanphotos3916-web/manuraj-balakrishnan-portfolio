"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { BrushUnderline, Magnetic } from "@/components/MotionPrimitives";
import {
  trackContactSubmit,
  trackEmailClick,
  trackLinkedInClick,
  trackResumeDownload,
} from "@/lib/analytics";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "delivered" }
  | { status: "mailto_fallback"; detail: string }
  | { status: "error"; detail: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Please describe your inquiry (at least 10 characters).";
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry — ${name.trim() || "Commerce Opportunity"}`
    );
    const body = encodeURIComponent(
      `Hi Manuraj,\n\n${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDetails = async () => {
    const text = `To: ${SITE_CONFIG.email}\nFrom: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      trackContactSubmit("validation_error");
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        delivered?: boolean;
        error?: string;
      };

      if (response.ok && data.delivered) {
        trackContactSubmit("sent");
        setSubmitState({ status: "delivered" });
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      if (data.configured === false) {
        trackContactSubmit("mailto_fallback");
        setSubmitState({
          status: "mailto_fallback",
          detail:
            data.error ||
            "Direct server email delivery is not configured in this deployment. Send your validated message directly via your email client below.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        detail:
          data.error ||
          "Unable to send via server right now. Please email manurajbalakrishnan@gmail.com directly.",
      });
    } catch {
      setSubmitState({
        status: "error",
        detail:
          "Network error while submitting. You can email manurajbalakrishnan@gmail.com directly.",
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Statement & Direct Channels */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <SectionEyebrow label="Contact" />
                <h2
                  id="contact-heading"
                  className="mt-5 text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.6rem]"
                >
                  Have a commerce challenge{" "}
                  <span className="font-editorial relative inline-block pr-1 font-normal italic text-[var(--accent)]">
                    worth solving?
                    <BrushUnderline className="absolute -bottom-1.5 left-0" />
                  </span>
                </h2>
                <p className="mt-7 max-w-md text-base leading-[1.8] text-[var(--text-secondary)]">
                  I&apos;m interested in opportunities where engineering, ecommerce strategy and
                  customer experience come together.
                </p>

                <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    onClick={() => trackEmailClick("contact_section")}
                    className="group flex items-center justify-between py-4 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-[11px] font-medium text-[var(--text-muted)]">
                          Email
                        </div>
                        <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                          {SITE_CONFIG.email}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </a>

                  <div className="flex items-center gap-3.5 py-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-[11px] font-medium text-[var(--text-muted)]">
                        Location
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {SITE_CONFIG.location}
                      </div>
                    </div>
                  </div>

                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLinkedInClick("contact_section")}
                    className="group flex items-center justify-between py-4 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-[11px] font-medium text-[var(--text-muted)]">
                          LinkedIn
                        </div>
                        <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                          {SITE_CONFIG.linkedinIsPlaceholder
                            ? "linkedin.com/in/YOUR-LINKEDIN-HANDLE (Placeholder)"
                            : "LinkedIn Profile"}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={SITE_CONFIG.resumePath}
                  download={SITE_CONFIG.resumeFilename}
                  onClick={() => trackResumeDownload("contact_section")}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Contact Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-10">
                <div className="mb-7 flex items-center justify-between border-b border-[var(--border-subtle)] pb-5">
                  <span className="text-base font-semibold text-[var(--text-primary)]">
                    Start a conversation
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">All fields required</span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                      />
                      {errors.name ? (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-[var(--accent)]">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                      />
                      {errors.email ? (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-[var(--accent)]">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      placeholder="Tell me about the role, commerce problem, or team challenge..."
                      className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-[var(--accent)]"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {submitState.status === "delivered" ? (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-[var(--text-primary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="font-semibold">Message delivered.</div>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          Thank you for reaching out. Your note has been sent to{" "}
                          {SITE_CONFIG.email}.
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {submitState.status === "mailto_fallback" ? (
                    <div
                      role="status"
                      className="rounded-2xl border border-[var(--accent)]/50 bg-[var(--bg-primary)] p-5"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <div className="space-y-3">
                          <div className="text-sm font-semibold text-[var(--text-primary)]">
                            Form validated — send directly via email
                          </div>
                          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                            {submitState.detail}
                          </p>
                          <div className="flex flex-wrap gap-2.5 pt-1">
                            <a
                              href={buildMailtoHref()}
                              onClick={() => trackEmailClick("contact_form_fallback")}
                              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Open Pre-Filled Email</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleCopyDetails}
                              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>Copy Message</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {submitState.status === "error" ? (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-[var(--accent)] bg-[var(--accent-soft)] p-4 text-sm text-[var(--text-primary)]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{submitState.detail}</span>
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Magnetic strength={0.16}>
                      <button
                        type="submit"
                        disabled={submitState.status === "submitting"}
                        className="inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(229,9,20,0.6)] transition-colors duration-200 hover:bg-[var(--accent-dark)] disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {submitState.status === "submitting" ? "Sending..." : "Send Message"}
                        </span>
                      </button>
                    </Magnetic>

                    <span className="text-xs text-[var(--text-muted)]">
                      Or email directly · India (IST)
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
