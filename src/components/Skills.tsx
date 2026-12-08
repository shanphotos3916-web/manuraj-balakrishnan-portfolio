"use client";

import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { onSpotlightMove } from "@/components/MotionPrimitives";

/** Bento column spans on a 6-column desktop grid, in SKILL_GROUPS order. */
const BENTO_SPANS = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="max-w-3xl">
            <SectionEyebrow label="Capabilities" />
            <h2
              id="skills-heading"
              className="mt-5 text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl"
            >
              Technical depth paired with{" "}
              <span className="font-editorial font-normal italic text-[var(--accent)]">
                commercial fluency.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-6">
          {SKILL_GROUPS.map((group, i) => (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              onPointerMove={onSpotlightMove}
              className={`spotlight group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 transition-colors duration-300 hover:border-[var(--border-strong)] sm:p-9 ${
                BENTO_SPANS[i] ?? "lg:col-span-2"
              }`}
            >
              <span aria-hidden="true" className="h-px w-8 bg-[var(--accent)]" />
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {group.title}
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                {group.description}
              </p>

              <ul className="mt-7 flex flex-wrap gap-2 sm:mt-auto sm:pt-7">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3.5 py-1.5 text-[13px] font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
