"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type Props = {
  jobId: string;
  jobTitle: string;
  defaultName: string;
  defaultEmail: string;
};

export default function ApplyModal({
  jobId,
  jobTitle,
  defaultName,
  defaultEmail,
}: Props) {
  const [name, setName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/jobs/${jobId}/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Failed to submit application");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error — could not submit. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="btn-stamp">
          Apply for this role
        </button>
      </DialogTrigger>
      <DialogContent>
        {submitted ? (
          <div>
            <span className="stamp">Pinned</span>
            <h2 className="notice-title mt-4 text-3xl">
              Application sent for {jobTitle}.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">
              The company can now read your note. You can track every
              application you send in one place.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/applications" className="btn-ink">
                View my applications
              </Link>
              <Link href="/jobs" className="btn-outline">
                Back to the board
              </Link>
            </div>
          </div>
        ) : (
          <>
            <DialogHeader>
              <span className="stamp w-fit">Apply</span>
              <DialogTitle>{jobTitle}</DialogTitle>
              <DialogDescription>
                Your name and email are prefilled from your account. Edit them
                if you want a different reply-to.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="mt-2 space-y-4">
              <div>
                <label htmlFor="apply-name" className="field-label mb-1.5">
                  Name
                </label>
                <input
                  id="apply-name"
                  className="input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="apply-email" className="field-label mb-1.5">
                  Email
                </label>
                <input
                  id="apply-email"
                  type="email"
                  className="input"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
              <div>
                <label htmlFor="apply-message" className="field-label mb-1.5">
                  Note to the company
                </label>
                <textarea
                  id="apply-message"
                  className="input min-h-28 resize-y"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Two or three lines on why this role fits you, and a link to your work."
                  required
                />
              </div>
              {error && (
                <p
                  role="alert"
                  className="border-2 border-stamp bg-stamp/10 px-3 py-2 text-sm font-semibold text-stamp"
                >
                  {error}
                </p>
              )}
              <button type="submit" className="btn-ink" disabled={loading}>
                {loading ? "Sending…" : "Send application"}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
