"use client";

import { GraduationCap } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";
import { Reveal, HairlineRule } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { onSpotlightMove } from "@/components/MotionPrimitives";

export function AboutExperience() {
  return (
    <div className="bg-[var(--bg-secondary)]">
      {/* ABOUT SECTION */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="mx-auto max-w-[1360px] px-5 pt-28 pb-24 sm:px-8 sm:pt-36 sm:pb-28 lg:px-12"
      >
        <Reveal>
          <SectionEyebrow label="About" />

          <div className="mt-6 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Monumental Statement */}
            <div className="lg:col-span-6">
              <h2
                id="about-heading"
                className="text-4xl leading-[1.06] font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.6rem]"
              >
                Engineering mindset.{" "}
                <span className="font-editorial font-normal italic text-[var(--accent)]">
                  Commerce understanding.
                </span>{" "}
                Leadership experience.
              </h2>

              <blockquote className="mt-12 border-l-2 border-[var(--accent)] pl-6">
                <p className="font-editorial text-2xl leading-[1.35] italic text-[var(--text-primary)] sm:text-3xl">
                  &ldquo;I believe good engineering should make the customer experience simpler and
                  the business stronger.&rdquo;
                </p>
                <footer className="mt-4 text-xs font-medium tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Manuraj Balakrishnan · India
                </footer>
              </blockquote>
            </div>

            {/* Right Warm Human Narrative */}
            <div className="space-y-6 lg:col-span-6 lg:pt-2">
              {ABOUT_CONTENT.paragraphs.slice(0, 4).map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`leading-[1.85] ${
                    idx === 0
                      ? "text-xl font-medium tracking-[-0.015em] text-[var(--text-primary)] sm:text-2xl"
                      : "text-base text-[var(--text-secondary)] sm:text-[1.0625rem]"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <HairlineRule />
      </div>

      {/* EXPERIENCE & EDUCATION SECTION */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="mx-auto max-w-[1360px] px-5 pt-24 pb-28 sm:px-8 sm:pt-28 sm:pb-36 lg:px-12"
      >
        <Reveal>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Column */}
            <div className="flex flex-col justify-between gap-12 lg:col-span-4">
              <div>
                <SectionEyebrow label="Experience" />
                <h2
                  id="experience-heading"
                  className="mt-5 text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl"
                >
                  4.5+ years across{" "}
                  <span className="font-editorial font-normal italic text-[var(--accent)]">
                    D2C scale
                  </span>{" "}
                  &amp; enterprise commerce.
                </h2>
              </div>

              {/* Clean Education Card */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Education</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {ABOUT_CONTENT.education.degree}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {ABOUT_CONTENT.education.institution}
                </p>
                <div className="mt-4 text-xs font-medium tracking-[0.1em] text-[var(--text-muted)]">
                  {ABOUT_CONTENT.education.period}
                </div>
              </div>
            </div>

            {/* Right Flowing Career Chapters */}
            <div className="lg:col-span-8">
              <ol className="relative ml-1.5 border-l border-[var(--border-strong)]">
                {ABOUT_CONTENT.experience.map((item) => (
                  <li
                    key={`${item.company}-${item.role}`}
                    className="group spotlight relative -ml-px rounded-r-2xl border-l border-transparent py-8 pr-4 pl-9 transition-colors duration-300 hover:border-[var(--accent)] sm:py-9 sm:pl-12"
                    onPointerMove={onSpotlightMove}
                  >
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-[2.35rem] -left-[6.5px] h-3 w-3 rounded-full border-2 border-[var(--bg-secondary)] transition-transform duration-300 group-hover:scale-125 sm:top-[2.6rem] ${
                        item.current ? "bg-[var(--accent)]" : "bg-[var(--border-strong)] group-hover:bg-[var(--accent)]"
                      }`}
                    >
                      {item.current ? (
                        <span className="absolute inset-0 animate-ping rounded-full bg-[var(--accent)] opacity-60 motion-reduce:hidden" />
                      ) : null}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
                          {item.company}
                        </h3>
                        {item.current ? (
                          <span className="rounded-full bg-[var(--accent)] px-3 py-0.5 text-[11px] font-semibold text-white">
                            Current
                          </span>
                        ) : null}
                      </div>

                      <span className="text-xs font-medium tracking-[0.06em] text-[var(--text-secondary)]">
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-2.5 text-sm font-semibold text-[var(--accent)]">
                      {item.role}
                    </div>

                    <p className="mt-4 max-w-2xl text-sm leading-[1.85] text-[var(--text-secondary)] sm:text-base">
                      {item.focus}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
