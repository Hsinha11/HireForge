import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex max-w-xl flex-col px-4 pt-16">
        <div className="sheet p-8 pt-10">
          <span className="pin" aria-hidden="true" />
          <p className="stamp">404</p>
          <h1 className="notice-title mt-4 text-4xl">
            This notice isn&apos;t on the board.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
            The page may have been removed, or the link is mistyped. Head back
            to the board and try again.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/jobs" className="btn-ink">
              Browse jobs
            </Link>
            <Link href="/" className="btn-outline">
              Home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
