import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import BrandMark from "@/components/BrandMark";

export default async function Footer() {
  const { userId } = await auth();

  return (
    <footer className="mt-16 border-t border-paper/15">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark />
            <p className="font-display text-2xl tracking-wide uppercase">
              HireForge
            </p>
          </div>
          <p className="mt-2 max-w-sm text-sm text-paper/70">
            Early-career tech roles at Indian startups and product teams, pinned
            fresh daily.
          </p>
          <p className="mt-3 max-w-md border-2 border-dashed border-paper/25 px-3 py-2 text-xs leading-relaxed text-paper/70">
            <span className="font-bold text-paper/85 uppercase">
              Board rules:
            </span>{" "}
            early-career roles only · free for jobseekers · external listings
            checked by hand
          </p>
        </div>
        <nav
          className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-paper/80"
          aria-label="Footer"
        >
          <Link href="/jobs" className="board-link py-1">
            Jobs
          </Link>
          <Link href="/companies" className="board-link py-1">
            Companies
          </Link>
          <Link href="/dashboard" className="board-link py-1">
            For companies
          </Link>
          {userId && (
            <Link href="/applications" className="board-link py-1">
              My applications
            </Link>
          )}
        </nav>
      </div>
    </footer>
  );
}
