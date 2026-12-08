import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug, SITE_CONFIG } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${study.client} — ${study.title}`,
    description: study.shortSummary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${study.client} | ${SITE_CONFIG.name}`,
      description: study.shortSummary,
      type: "article",
      url: `${SITE_CONFIG.siteUrl}/work/${study.slug}`,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === study.slug);
  const prevStudy =
    CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />

      <main id="main-content" className="pt-32 pb-28 sm:pt-36">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          {/* Top Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--accent)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Selected Work</span>
            </Link>

            <div className="font-mono text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              Case Study
            </div>
          </div>

          {/* Pure Editorial Monograph Header */}
          <header className="mt-12 sm:mt-16">
            <div className="flex flex-wrap items-center gap-4">
              {study.clientLogo ? (
                <span
                  className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl p-1.5 shadow-sm ring-1 ring-black/5 ${study.clientLogoOnDark ? "bg-[#111111]" : "bg-white"}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={study.clientLogo}
                    alt={`${study.client} logo`}
                    width={36}
                    height={36}
                    className="h-full w-full object-contain"
                  />
                </span>
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)] font-mono text-sm font-bold text-white">
                  {study.clientInitials}
                </span>
              )}

              <div>
                <div className="text-xs font-bold tracking-[0.18em] text-[var(--accent)] uppercase">
                  {study.client}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {study.category}
                </div>
              </div>
            </div>

            <h1 className="mt-8 max-w-4xl text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {study.title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-[1.8] text-[var(--text-secondary)] sm:text-xl">
              {study.shortSummary}
            </p>

            {/* Metadata Ribbon */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-y border-[var(--border-subtle)] py-7 sm:grid-cols-3">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Client / Initiative
                </div>
                <div className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                  {study.client}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Discipline
                </div>
                <div className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                  {study.category}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Outcome / Status
                </div>
                <div className="mt-1.5 text-base font-semibold text-[var(--accent)]">
                  {study.status || study.result.headline}
                </div>
              </div>
            </div>
          </header>

          {/* Long-Form Editorial Body — Pure Typography, Zero Visual UI */}
          <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-16 lg:col-span-8">
              {/* Problem */}
              <section aria-labelledby="problem-heading">
                <div className="text-xs font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
                  01 · The Problem
                </div>
                <h2
                  id="problem-heading"
                  className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  Context &amp; commercial constraint
                </h2>
                <p className="mt-5 text-base leading-[1.9] text-[var(--text-secondary)] sm:text-lg">
                  {study.problem}
                </p>
              </section>

              {/* What I Built / Contributed */}
              <section aria-labelledby="built-heading">
                <div className="text-xs font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
                  02 · Execution
                </div>
                <h2
                  id="built-heading"
                  className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  {study.slug === "alo-yoga-turkey" ? "What I contributed" : "What I built"}
                </h2>
                <ul className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {study.whatIBuilt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 py-4 text-base leading-relaxed text-[var(--text-primary)]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Superkicks Engineering Challenge */}
              {study.engineeringChallenge ? (
                <section
                  aria-labelledby="challenge-heading"
                  className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--bg-secondary)] p-7 sm:p-10"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>03 · Engineering Challenge</span>
                  </div>
                  <h2
                    id="challenge-heading"
                    className="mt-3 font-editorial text-3xl italic text-[var(--text-primary)] sm:text-4xl"
                  >
                    {study.engineeringChallenge.heading}
                  </h2>
                  <p className="mt-4 text-base leading-[1.85] text-[var(--text-secondary)]">
                    {study.engineeringChallenge.summary}
                  </p>
                  <div className="mt-6 border-l-2 border-[var(--accent)] pl-5">
                    <div className="text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                      Solution Implemented
                    </div>
                    <p className="mt-2 text-base leading-[1.8] text-[var(--text-primary)]">
                      {study.engineeringChallenge.solution}
                    </p>
                  </div>
                </section>
              ) : null}

              {/* Fang Oral Pure-Editorial Before vs. After Breakdown */}
              {study.beforeAfterNotes ? (
                <section aria-labelledby="comparison-heading">
                  <div className="text-xs font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
                    03 · Experience Shift
                  </div>
                  <h2
                    id="comparison-heading"
                    className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                  >
                    Before &amp; after redesign
                  </h2>

                  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-7">
                      <div className="text-xs font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                        Before Redesign
                      </div>
                      <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {study.beforeAfterNotes.before.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[var(--accent)]/50 bg-[var(--bg-secondary)] p-6 sm:p-7">
                      <div className="text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                        After Redesign
                      </div>
                      <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[var(--text-primary)]">
                        {study.beforeAfterNotes.after.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              ) : null}

              {/* Agentic Commerce Capabilities */}
              {study.capabilities ? (
                <section aria-labelledby="capabilities-heading">
                  <div className="text-xs font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
                    03 · Enabled Capabilities
                  </div>
                  <h2
                    id="capabilities-heading"
                    className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                  >
                    Protocol &amp; commerce capabilities
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {study.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6"
                      >
                        <div className="text-base font-semibold text-[var(--text-primary)]">
                          {cap}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            {/* Right Sticky Dossier */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-7">
                  <div className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
                    Verified Result &amp; Attribution
                  </div>
                  <div className="mt-3 font-editorial text-3xl italic leading-tight text-[var(--text-primary)]">
                    {study.result.headline}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {study.result.detail}
                  </p>
                  <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    {study.result.attributionNote}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7">
                  <div className="text-[11px] font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                    Key Focus Areas
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/#contact"
                  className="flex w-full items-center justify-between rounded-full bg-[var(--accent)] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
                >
                  <span>Discuss a similar challenge</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Previous / Next Monograph Navigation */}
          <nav
            aria-label="Case study pagination"
            className="mt-24 grid grid-cols-1 gap-5 border-t border-[var(--border-subtle)] pt-12 sm:grid-cols-2"
          >
            <Link
              href={`/work/${prevStudy.slug}`}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 transition-colors hover:border-[var(--accent)]"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </div>
              <div className="mt-3 text-xl font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                {prevStudy.client}
              </div>
              <div className="mt-1 text-sm text-[var(--text-secondary)]">
                {prevStudy.title}
              </div>
            </Link>

            <Link
              href={`/work/${nextStudy.slug}`}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 text-left transition-colors hover:border-[var(--accent)] sm:text-right"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] sm:justify-end">
                <span>Next</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="mt-3 text-xl font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                {nextStudy.client}
              </div>
              <div className="mt-1 text-sm text-[var(--text-secondary)]">
                {nextStudy.title}
              </div>
            </Link>
          </nav>
        </div>
      </main>

      <Footer />
    </div>
  );
}
