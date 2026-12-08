"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUp, Download, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import {
  trackEmailClick,
  trackLinkedInClick,
  trackResumeDownload,
} from "@/lib/analytics";

/**
 * Big footer wordmark that scales its font size so the name spans the full
 * width of its container on one line. Re-fits on resize and once fonts load.
 */
function FitWordmark({ first, last }: { first: string; last: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState<number | null>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const measure = measureRef.current;
    if (!wrap || !measure) return;

    const fit = () => {
      const current = parseFloat(getComputedStyle(measure).fontSize);
      const natural = measure.getBoundingClientRect().width;
      const available = wrap.clientWidth;
      if (!current || !natural || !available) return;
      setFontSize(Math.floor((current * available / natural) * 100) / 100);
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(wrap);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) fit();
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="text-[clamp(2.1rem,8vw,7.5rem)] leading-[1] tracking-[-0.04em] whitespace-nowrap"
      style={fontSize ? { fontSize: `${fontSize}px` } : undefined}
    >
      <span ref={measureRef} className="inline-block">
        <span className="font-semibold text-[var(--text-primary)]">{first}</span>{" "}
        <span className="font-editorial text-[var(--accent)] italic">{last}</span>
      </span>
    </div>
  );
}

export function Footer() {
  const [firstName, ...rest] = SITE_CONFIG.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-16 pb-6">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 border-b border-[var(--border-subtle)] pb-12 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <span className="relative block h-10 w-10 shrink-0 overflow-hidden">
              <Image
                src={SITE_CONFIG.logoSrc}
                alt=""
                fill
                sizes="40px"
                className="scale-[1.5] object-cover"
              />
            </span>
            <div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                {SITE_CONFIG.name}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {SITE_CONFIG.role} · {SITE_CONFIG.location}
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.sectionId}
                href={item.href}
                className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} {SITE_CONFIG.name}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[var(--text-secondary)]">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              onClick={() => trackEmailClick("footer")}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLinkedInClick("footer")}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={SITE_CONFIG.resumePath}
              download={SITE_CONFIG.resumeFilename}
              onClick={() => trackResumeDownload("footer")}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="mx-auto mt-14 max-w-[1360px] px-5 pb-4 select-none sm:px-8 lg:px-12">
        <FitWordmark first={firstName} last={lastName} />
      </div>
    </footer>
  );
}
