"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="sheet pt-10 p-8 max-w-lg">
        <span className="pin" aria-hidden="true" />
        <p className="stamp">Board offline</p>
        <h1 className="notice-title mt-4 text-4xl">
          The board couldn&apos;t load.
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
          Check the Supabase environment variables and that the schema from{" "}
          <code className="font-bold">supabase/schema.sql</code> has been run,
          then try again.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn-ink">
            Try again
          </button>
          <Link href="/" className="btn-outline">
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
