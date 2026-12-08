"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Code2, Trophy } from "lucide-react";
import { AWARDS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { onSpotlightMove } from "@/components/MotionPrimitives";

const ICON_MAP = {
  trophy: Trophy,
  code: Code2,
  certificate: BadgeCheck,
};

export function Awards() {
  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-28 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <SectionEyebrow label="Recognition" />
              <h2
                id="awards-heading"
                className="mt-5 text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl"
              >
                Awards &amp;{" "}
                <span className="font-editorial font-normal italic text-[var(--accent)]">
                  certification.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)] lg:pb-1 lg:text-right">
              Frontend craft recognised at Marmeto, and a Shopify storefront certification.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] bg-[var(--border-subtle)] md:grid-cols-3">
          {AWARDS.map((item, i) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onPointerMove={onSpotlightMove}
                className="spotlight group relative flex min-h-[17.5rem] flex-col bg-[var(--bg-card)] p-8 sm:p-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--accent)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <div className="mt-auto pt-12">
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                    {item.type}
                  </div>
                  <h3 className="mt-3 text-2xl leading-[1.15] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <div className="mt-3 text-sm text-[var(--text-secondary)]">{item.issuer}</div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
