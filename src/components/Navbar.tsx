import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Menu } from "lucide-react";
import { isAdmin } from "@/lib/auth";

export default async function Navbar() {
  const { userId } = await auth();
  const admin = userId ? await isAdmin() : false;

  const links = [
    { href: "/jobs", label: "Jobs" },
    { href: "/companies", label: "Companies" },
    { href: "/dashboard", label: "For companies" },
  ];

  return (
    <header className="px-4 pt-5">
      <div className="sheet relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-7">
        <span className="pin hidden sm:block" aria-hidden="true" />
        <Link
          href="/"
          className="font-display text-3xl tracking-wide uppercase sm:text-4xl"
        >
          HireForge
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-bold tracking-[0.14em] text-ink uppercase underline-offset-4 hover:underline hover:decoration-stamp hover:decoration-2"
            >
              {link.label}
            </Link>
          ))}
          {admin && (
            <Link
              href="/admin"
              className="text-[11px] font-bold tracking-[0.14em] text-stamp uppercase underline-offset-4 hover:underline hover:decoration-2"
            >
              Admin
            </Link>
          )}
          {userId && (
            <Link
              href="/applications"
              className="text-[11px] font-bold tracking-[0.14em] text-ink uppercase underline-offset-4 hover:underline hover:decoration-stamp hover:decoration-2"
            >
              My applications
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in" className="link-ink text-sm font-semibold">
              Sign in
            </Link>
            <Link href="/sign-up" className="btn-ink">
              Sign up
            </Link>
          </SignedOut>
          <Link
            href="/dashboard"
            className="btn-stamp -rotate-2 px-4 py-2.5 text-[11px]"
          >
            Post a job
          </Link>
        </div>

        <details className="group relative md:hidden">
          <summary
            className="flex cursor-pointer list-none items-center gap-2 p-1 text-ink [&::-webkit-details-marker]:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-6" />
          </summary>
          <div className="sheet absolute top-full right-0 z-40 mt-3 flex w-64 flex-col gap-3 p-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-bold tracking-[0.14em] text-ink uppercase"
              >
                {link.label}
              </Link>
            ))}
            {admin && (
              <Link
                href="/admin"
                className="text-xs font-bold tracking-[0.14em] text-stamp uppercase"
              >
                Admin
              </Link>
            )}
            {userId && (
              <Link
                href="/applications"
                className="text-xs font-bold tracking-[0.14em] text-ink uppercase"
              >
                My applications
              </Link>
            )}
            <div className="mt-2 flex flex-col gap-3 border-t border-dashed border-ink/30 pt-4">
              <SignedIn>
                <div className="flex items-center gap-3">
                  <UserButton afterSignOutUrl="/" />
                  <span className="text-xs text-ink/70">Account</span>
                </div>
              </SignedIn>
              <SignedOut>
                <Link href="/sign-in" className="link-ink text-sm font-semibold">
                  Sign in
                </Link>
                <Link href="/sign-up" className="btn-ink">
                  Sign up
                </Link>
              </SignedOut>
              <Link href="/dashboard" className="btn-stamp">
                Post a job
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
