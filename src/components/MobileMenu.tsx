"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Menu } from "lucide-react";

type Props = {
  links: { href: string; label: string }[];
  isAdmin: boolean;
  isSignedIn: boolean;
};

export default function MobileMenu({ links, isAdmin, isSignedIn }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
    if (ref.current) ref.current.open = false;
  }

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) close();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <details
      ref={ref}
      className="relative lg:hidden"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary
        className="flex cursor-pointer list-none items-center gap-2 p-2 text-ink [&::-webkit-details-marker]:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-6" />
      </summary>
      <div className="sheet absolute top-full right-0 z-40 mt-3 flex w-64 flex-col p-5">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={close}
            className="py-2 text-sm font-bold tracking-[0.14em] text-ink uppercase"
          >
            {link.label}
          </Link>
        ))}
        {isAdmin && (
          <Link
            href="/admin"
            onClick={close}
            className="py-2 text-sm font-bold tracking-[0.14em] text-stamp uppercase"
          >
            Admin
          </Link>
        )}
        {isSignedIn && (
          <Link
            href="/applications"
            onClick={close}
            className="py-2 text-sm font-bold tracking-[0.14em] text-ink uppercase"
          >
            My applications
          </Link>
        )}
        <div className="mt-2 flex flex-col gap-2 border-t border-dashed border-ink/30 pt-4">
          {isSignedIn ? (
            <div className="flex items-center gap-3 py-1">
              <UserButton afterSignOutUrl="/" />
              <span className="text-xs text-ink/70">Account</span>
            </div>
          ) : (
            <>
              <Link
                href="/sign-in"
                onClick={close}
                className="link-ink py-1.5 text-sm font-semibold"
              >
                Sign in
              </Link>
              <Link href="/sign-up" onClick={close} className="btn-ink">
                Sign up
              </Link>
            </>
          )}
          <Link href="/dashboard" onClick={close} className="btn-stamp mt-1">
            Post a job
          </Link>
        </div>
      </div>
    </details>
  );
}
