"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { HERO_CONTENT, SITE_CONFIG } from "@/data/portfolio";
import { AnimatedMetricValue, Magnetic, onSpotlightMove } from "@/components/MotionPrimitives";
import { trackResumeDownload } from "@/lib/analytics";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Headline line that slides up from behind a mask. */
function MaskedLine({
  children,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  return (
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
      <motion.span
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Red italic phrase that rolls through what Manu builds. */
function WordCycler({ words }: { words: string[] }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => window.clearInterval(id);
  }, [reduced, words.length]);

  return (
    <span className="relative block h-[1.5em] min-w-0 flex-1 overflow-hidden pr-3 text-[1.18em] leading-[1.5] text-[var(--accent)]">
      <AnimatePresence initial={false}>
        <motion.span
          key={words[index]}
          initial={reduced ? false : { y: "105%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduced ? undefined : { y: "-105%", opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="font-editorial absolute inset-x-0 top-0 block font-normal tracking-[-0.02em] whitespace-nowrap italic"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Crisp portrait card with a red offset block, 3D tilt and a glass nameplate. */
function PortraitCard() {
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 140, damping: 16 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 140, damping: 16 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onSpotlightMove(e);
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="group relative aspect-[4/5] w-full lg:aspect-auto lg:h-full lg:min-h-[30rem]"
      style={{ perspective: 1400 }}
    >
      {/* Solid red offset block */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -18, y: -18 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-[var(--accent)] transition-transform duration-500 ease-out group-hover:translate-x-5 group-hover:translate-y-5 lg:translate-x-5 lg:translate-y-5 lg:group-hover:translate-x-7 lg:group-hover:translate-y-7"
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
        className="absolute inset-0 overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]"
      >
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
          className="absolute inset-0 origin-[55%_15%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
        >
          <Image
            src={SITE_CONFIG.portraitSrc}
            alt={`${SITE_CONFIG.name} — ${SITE_CONFIG.role}`}
            fill
            priority
            quality={90}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-[55%_4%]"
          />
        </motion.div>

        {/* Soft floor so the nameplate always reads */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent"
        />

        {/* Cursor-following highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(320px circle at var(--mx, 50%) var(--my, 30%), rgba(255,255,255,0.14), transparent 70%)",
          }}
        />

        {/* Glass nameplate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease: EASE }}
          className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/45 px-4 py-3 text-white backdrop-blur-xl"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{SITE_CONFIG.name}</div>
            <div className="mt-0.5 truncate text-xs text-white/70">{HERO_CONTENT.introTag}</div>
          </div>
          <a
            href="#contact"
            className="group/btn inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
          >
            Say hello
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Ambient crimson light behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-40 -z-10 h-[620px] w-[620px] rounded-full lg:h-[860px] lg:w-[860px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(229,9,20,0.2) 0%, rgba(178,7,16,0.07) 45%, transparent 70%)",
        }}
      />

      <div className="flex flex-1 items-center">
        <div className="mx-auto grid w-full max-w-[1360px] gap-16 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-12 lg:items-stretch lg:gap-14 lg:px-12 lg:pt-28 lg:pb-12">
          {/* Intro */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <h1 className="text-[clamp(3.3rem,6.8vw,7.2rem)] leading-[1] font-semibold tracking-[-0.05em] text-[var(--text-primary)]">
              <span className="sr-only">
                {HERO_CONTENT.greeting} {HERO_CONTENT.firstName}
              </span>
              <span aria-hidden="true" className="block">
                <MaskedLine delay={0.15}>{HERO_CONTENT.greeting}</MaskedLine>
                <MaskedLine
                  delay={0.28}
                  className="font-editorial w-fit pr-3 text-[1.1em] font-normal tracking-[-0.025em] text-[var(--accent)] italic"
                >
                  {HERO_CONTENT.firstName}
                </MaskedLine>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
              className="mt-6 flex items-center gap-3 text-[clamp(1.35rem,2.3vw,2.2rem)] font-medium tracking-[-0.02em] text-[var(--text-primary)]"
            >
              <span className="sr-only">
                {HERO_CONTENT.buildLead} {HERO_CONTENT.cycleWords.join(" ")}
              </span>
              <span aria-hidden="true" className="shrink-0">
                {HERO_CONTENT.buildLead}
              </span>
              <span aria-hidden="true" className="min-w-0 flex-1">
                <WordCycler words={HERO_CONTENT.cycleWords} />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.58, ease: EASE }}
              className="mt-4 max-w-lg text-base leading-[1.7] text-[var(--text-secondary)] sm:text-lg"
            >
              {HERO_CONTENT.introText}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.67, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic strength={0.18}>
                <a
                  href="#work"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(229,9,20,0.65)] transition-shadow duration-300 hover:shadow-[0_18px_44px_-10px_rgba(229,9,20,0.8)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[160%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]"
                  />
                  <span className="relative">View Selected Work</span>
                  <ArrowDownRight
                    className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                    aria-hidden="true"
                  />
                </a>
              </Magnetic>

              <Magnetic strength={0.16}>
                <a
                  href={SITE_CONFIG.resumePath}
                  download={SITE_CONFIG.resumeFilename}
                  onClick={() => trackResumeDownload("hero")}
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[var(--border-strong)] px-7 py-4 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent)]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-y-full bg-[var(--accent)] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                  />
                  <Download
                    className="relative h-4 w-4 transition-colors duration-300 group-hover:text-white"
                    aria-hidden="true"
                  />
                  <span className="relative transition-colors duration-300 group-hover:text-white">
                    Resume
                  </span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Portrait */}
          <div className="pr-3 pb-3 lg:col-span-5 lg:pr-5 lg:pb-5">
            <PortraitCard />
          </div>
        </div>
      </div>

      {/* Metrics band */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.6, ease: EASE }}
        className="relative z-10 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-dark)] text-white"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-y-7 px-5 py-8 sm:grid-cols-4 sm:px-8 lg:px-12">
          {HERO_CONTENT.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`group ${
                idx > 0 ? "sm:border-l sm:border-white/25 sm:pl-8" : ""
              } ${idx % 2 === 1 ? "border-l border-white/25 pl-5 sm:pl-8" : "pr-4"}`}
            >
              <div className="text-3xl font-semibold tracking-[-0.04em] transition-transform duration-300 group-hover:-translate-y-1 sm:text-4xl lg:text-5xl">
                <AnimatedMetricValue value={metric.value} />
              </div>
              <div className="mt-2 text-[11px] font-semibold tracking-[0.14em] text-white/85 uppercase">
                {metric.label}
              </div>
              {metric.footnote ? (
                <p className="mt-1 max-w-[16rem] text-xs leading-snug text-white/75">
                  {metric.footnote}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
