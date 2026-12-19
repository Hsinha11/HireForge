import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-paper/15">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl tracking-wide uppercase">
            HireForge
          </p>
          <p className="mt-1 max-w-sm text-sm text-paper/70">
            Early-career tech roles at Indian startups and product teams, pinned
            fresh daily.
          </p>
        </div>
        <nav
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/80"
          aria-label="Footer"
        >
          <Link href="/jobs" className="board-link">
            Jobs
          </Link>
          <Link href="/companies" className="board-link">
            Companies
          </Link>
          <Link href="/dashboard" className="board-link">
            For companies
          </Link>
          <Link href="/applications" className="board-link">
            My applications
          </Link>
        </nav>
      </div>
    </footer>
  );
}
