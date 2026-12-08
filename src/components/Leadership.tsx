"use client";

import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { LEADERSHIP_CONTENT } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import {
  AnimatedMetricValue,
  BrushUnderline,
  onSpotlightMove,
} from "@/components/MotionPrimitives";

export function Leadership() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-28 sm:py-36"
    >
      {/* Subtle Crimson Editorial Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(229,9,20,0.22) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Oversized Editorial Headline */}
        <Reveal>
          <SectionEyebrow label="Technical Leadership" />
          <h2
            id="leadership-heading"
            className="mt-5 max-w-5xl text-4xl leading-[1.01] font-semibold tracking-[-0.045em] text-[var(--text-primary)] sm:text-6xl lg:text-[5rem]"
          >
            Good engineering is built by{" "}
            <span className="font-editorial relative inline-block pr-1 font-normal italic tracking-[-0.01em] text-[var(--accent)]">
              good teams.
              <BrushUnderline className="absolute -bottom-1.5 left-0" />
            </span>
          </h2>
        </Reveal>

        {/* Monumental Impact Numbers */}
        <Reveal delay={0.08}>
          <div className="mt-16 grid grid-cols-1 gap-10 border-y border-[var(--border-subtle)] py-12 md:grid-cols-2 md:gap-0">
            {LEADERSHIP_CONTENT.keyStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={
                  idx === 1
                    ? "border-t border-[var(--border-subtle)] pt-10 md:border-t-0 md:border-l md:pt-0 md:pl-14"
                    : "md:pr-14"
                }
              >
                <div className="text-6xl font-semibold tracking-[-0.05em] text-[var(--accent)] sm:text-7xl lg:text-8xl">
                  <AnimatedMetricValue value={stat.value} />
                </div>
                <div className="mt-3 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                  {stat.label}
                </div>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Leadership Pillars + Featured Internal Tool */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {LEADERSHIP_CONTENT.pillars.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onPointerMove={onSpotlightMove}
                  className="spotlight group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-7 transition-colors duration-300 hover:border-[var(--accent)]/60 sm:p-8"
                >
                  <div>
                    <span aria-hidden="true" className="block h-px w-8 bg-[var(--accent)]" />
                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.8] text-[var(--text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* Highlighted Internal Engineering Tool Card */}
          <Reveal delay={0.14} className="lg:col-span-4">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--accent)]/60 bg-gradient-to-b from-[#1A090A] to-[#0E0E0E] p-8 text-white">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E50914] px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-white">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Internal Initiative</span>
                </div>

                <h3 className="mt-6 font-editorial text-3xl leading-[1.12] italic text-white sm:text-4xl">
                  {LEADERSHIP_CONTENT.internalTool.title}
                </h3>

                <p className="mt-4 text-sm leading-[1.85] text-neutral-300 sm:text-base">
                  {LEADERSHIP_CONTENT.internalTool.description}
                </p>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5">
                <div className="text-[11px] font-medium tracking-[0.12em] text-neutral-400 uppercase">
                  Built to elevate
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-white">
                  <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">
                    Design Reviews
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">
                    QA Velocity
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">
                    Stakeholder Alignment
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
