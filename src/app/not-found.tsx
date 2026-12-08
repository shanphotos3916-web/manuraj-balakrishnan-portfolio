import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-primary)] px-6 text-center text-[var(--text-primary)]">
      <div className="text-xs font-semibold tracking-[0.22em] text-[var(--accent)] uppercase">
        Error 404
      </div>
      <h1 className="mt-4 font-editorial text-5xl italic sm:text-7xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
        The page you requested does not exist on this portfolio. Return to the main experience or
        explore selected case studies.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-dark)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>
    </main>
  );
}
