import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import BrandMark from "@/components/BrandMark";
import MobileMenu from "@/components/MobileMenu";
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
        <Link href="/" className="flex items-center gap-3">
          <BrandMark />
          <span className="font-display text-3xl tracking-wide uppercase sm:text-4xl">
            HireForge
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-bold tracking-[0.12em] text-ink uppercase underline-offset-4 hover:underline hover:decoration-stamp hover:decoration-2"
            >
              {link.label}
            </Link>
          ))}
          {admin && (
            <Link
              href="/admin"
              className="text-xs font-bold tracking-[0.12em] text-stamp uppercase underline-offset-4 hover:underline hover:decoration-2"
            >
              Admin
            </Link>
          )}
          {userId && (
            <Link
              href="/applications"
              className="text-xs font-bold tracking-[0.12em] text-ink uppercase underline-offset-4 hover:underline hover:decoration-stamp hover:decoration-2"
            >
              My applications
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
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

        <MobileMenu
          links={links}
          isAdmin={admin}
          isSignedIn={Boolean(userId)}
        />
      </div>
    </header>
  );
}
