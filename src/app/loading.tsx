export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="px-4 pt-5">
        <div className="sheet mx-auto flex h-[76px] max-w-6xl items-center px-5 sm:px-7">
          <span className="font-display text-3xl tracking-wide uppercase opacity-40 sm:text-4xl">
            HireForge
          </span>
        </div>
      </div>
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <div className="sheet p-6 pt-10 sm:p-8">
          <span className="pin" aria-hidden="true" />
          <p className="font-display text-2xl tracking-wide uppercase">
            Loading the board…
          </p>
          <p className="mt-2 text-sm text-ink/70">Pinning the latest notices.</p>
        </div>
      </main>
    </div>
  );
}
