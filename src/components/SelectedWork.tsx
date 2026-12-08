"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type ProjectCaseStudy } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { onSpotlightMove } from "@/components/MotionPrimitives";
import { trackCaseStudyOpen } from "@/lib/analytics";

function CaseStudyLogo({ study }: { study: ProjectCaseStudy }) {
  if (!study.clientLogo) {
    return (
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] font-mono text-xs font-bold tracking-[0.06em] text-white">
        {study.clientInitials}
      </span>
    );
  }

  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1.5 shadow-sm ring-1 ring-black/5 ${study.clientLogoOnDark ? "bg-[#111111]" : "bg-white"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={study.clientLogo}
        alt={`${study.client} logo`}
        width={32}
        height={32}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </span>
  );
}

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionEyebrow label="Selected Work" />
              <h2
                id="selected-work-heading"
                className="mt-5 text-4xl leading-[1.03] font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
              >
                Commerce engineering, told through{" "}
                <span className="font-editorial font-normal italic text-[var(--accent)]">
                  real constraints.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Four in-depth case studies across sneaker drop architecture, conversion redesigns,
                Shopify Plus checkout compliance, and agentic commerce protocols.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Pure Luxury Editorial Case Study Chapters — Zero Synthetic UI */}
        <div className="mt-16 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] sm:mt-20">
          {CASE_STUDIES.map((study, index) => (
            <Reveal key={study.id} delay={index * 0.05}>
              <article
                onPointerMove={onSpotlightMove}
                className="spotlight group relative -mx-4 rounded-3xl px-4 py-12 transition-colors duration-300 sm:-mx-6 sm:px-6 sm:py-16"
              >
                <Link
                  href={`/work/${study.slug}`}
                  onClick={() => trackCaseStudyOpen(study.slug, study.client)}
                  data-cursor="READ"
                  className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
                >
                  {/* Column 1: Full-Color Client Mark */}
                  <div className="flex items-center gap-5 lg:col-span-3">
                    <div className="flex items-center gap-3.5">
                      <CaseStudyLogo study={study} />
                      <div>
                        <div className="text-xs font-bold tracking-[0.16em] text-[var(--text-primary)] uppercase">
                          {study.client}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                          {study.category.split(" / ")[0]}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Monumental Headline, Story & Tags */}
                  <div className="lg:col-span-6">
                    <div className="text-xs font-medium tracking-[0.08em] text-[var(--text-muted)]">
                      {study.category}
                    </div>
                    <h3 className="mt-2.5 text-2xl leading-[1.15] font-semibold tracking-[-0.03em] text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent)] sm:text-3xl lg:text-[2.15rem]">
                      {study.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-[var(--text-secondary)] sm:text-base">
                      {study.shortSummary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: Verified Outcome & Magnetic Arrow */}
                  <div className="flex flex-col justify-between gap-6 lg:col-span-3 lg:items-end lg:text-right">
                    <div className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 text-left transition-colors duration-300 group-hover:border-[var(--accent)]/50">
                      <div className="text-[10px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                        Verified Outcome
                      </div>
                      <div className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                        {study.result.headline}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {study.result.attributionNote}
                      </p>
                    </div>

                    <motion.span
                      className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors group-hover:text-[var(--accent)]"
                    >
                      <span>Read Case Study</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </motion.span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
