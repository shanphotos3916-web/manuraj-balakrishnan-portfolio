"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { trackResumeDownload } from "@/lib/analytics";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [observedSection, setObservedSection] = useState<string>("");
  const activeSection = pathname.startsWith("/work") ? "work" : observedSection;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname.startsWith("/work")) return;

    // A tall section (Selected Work) never fills enough of the viewport to pass an
    // intersection-ratio threshold, so the spy uses a probe line instead: the last
    // nav section whose top has crossed it is the active one.
    const update = () => {
      const probe = window.innerHeight * 0.35;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probe) current = item.sectionId;
      }
      setObservedSection(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 px-4 pt-4 transition-all duration-300 sm:px-6 lg:px-10">
        <div
          className={`mx-auto flex h-16 max-w-[1360px] items-center justify-between rounded-full px-4 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.65)] backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* Brand Signature */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label={`${SITE_CONFIG.name} — Home`}
          >
            <span className="relative block h-9 w-9 shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <Image
                src={SITE_CONFIG.logoSrc}
                alt=""
                fill
                sizes="36px"
                className="scale-[1.5] object-cover"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                Manuraj Balakrishnan
              </span>
              <span className="hidden text-[11px] text-[var(--text-secondary)] sm:block">
                Ecommerce Engineering
              </span>
            </span>
          </Link>

          {/* Center Floating Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 p-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <Link
                  key={item.sectionId}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={SITE_CONFIG.resumePath}
              download={SITE_CONFIG.resumeFilename}
              onClick={() => trackResumeDownload("navbar")}
              className="hidden items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold tracking-[0.04em] text-white transition-all duration-200 hover:bg-[var(--accent-dark)] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg-primary)] px-7 pt-28 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.sectionId}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline justify-between border-b border-[var(--border-subtle)] py-4"
                  >
                    <span className="font-editorial text-4xl italic text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={SITE_CONFIG.resumePath}
                download={SITE_CONFIG.resumeFilename}
                onClick={() => {
                  trackResumeDownload("mobile_menu");
                  setMobileOpen(false);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center justify-between pt-2 text-xs text-[var(--text-secondary)]">
                <span>{SITE_CONFIG.location}</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  <span>{SITE_CONFIG.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
