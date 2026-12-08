"use client";

import { ArrowUpRight } from "lucide-react";
import { BRANDS, type BrandItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { onSpotlightMove } from "@/components/MotionPrimitives";

function BrandCell({ brand }: { brand: BrandItem }) {
  const dark = Boolean(brand.logoOnDark);

  return (
    <li className="contents">
      <a
        href={brand.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the ${brand.name} store`}
        onPointerMove={onSpotlightMove}
        style={{ ["--spot" as string]: dark ? "rgba(229,9,20,0.28)" : "rgba(229,9,20,0.10)" }}
        className={`spotlight group relative flex aspect-[5/4] items-center justify-center px-6 outline-offset-[-3px] sm:aspect-[4/3] lg:aspect-[5/4] ${
          dark ? "bg-[#101010]" : "bg-[var(--paper)]"
        }`}
      >
        {brand.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={brand.logo}
            alt=""
            width={160}
            height={90}
            loading="lazy"
            decoding="async"
            className="h-[34%] w-[62%] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.07]"
          />
        ) : (
          <span className="font-mono text-lg font-bold tracking-[0.1em] text-[var(--paper-ink)]">
            {brand.initials}
          </span>
        )}

        <span
          className={`absolute bottom-3.5 left-4 text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors duration-300 ${
            dark
              ? "text-white/45 group-hover:text-white/90"
              : "text-[var(--paper-ink)]/45 group-hover:text-[var(--paper-ink)]/90"
          }`}
        >
          {brand.name}
        </span>

        <ArrowUpRight
          className={`absolute top-3.5 right-3.5 h-4 w-4 translate-y-1 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 ${
            dark ? "text-white" : "text-[var(--accent)]"
          }`}
          aria-hidden="true"
        />
      </a>
    </li>
  );
}

export function Brands() {
  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <SectionEyebrow label="Brands" />
              <h2
                id="brands-heading"
                className="mt-5 text-3xl leading-[1.06] font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl"
              >
                Commerce brands I&apos;ve{" "}
                <span className="font-editorial font-normal italic text-[var(--accent)]">
                  engineered for.
                </span>
              </h2>
            </div>

            <div className="flex items-end gap-5">
              <span className="font-editorial text-7xl leading-[0.8] italic text-[var(--accent)] sm:text-8xl">
                {BRANDS.length}
              </span>
              <p className="max-w-[15rem] pb-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                consumer, lifestyle, fashion, home, audio and wellness stores. Select a logo to
                open the live store.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul
            aria-label="Brands worked with"
            className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-[var(--paper-line)] bg-[var(--paper-line)] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] sm:grid-cols-4 lg:grid-cols-5"
          >
            {BRANDS.map((brand) => (
              <BrandCell key={brand.name} brand={brand} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
