"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { JOB_TYPES } from "@/lib/types";
import SelectMenu from "@/components/SelectMenu";

export default function AdminJobPosting() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: JOB_TYPES[0] as string,
    salary: "",
    description: "",
    externalUrl: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const response = await fetch("/api/admin/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, salary: Number(form.salary) }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Failed to post job");
        return;
      }

      setSuccess(true);
      setForm({
        title: "",
        company: "",
        location: "",
        type: JOB_TYPES[0],
        salary: "",
        description: "",
        externalUrl: "",
      });
      router.refresh();
    } catch {
      setError("Network error — could not post the role. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
      <div>
        <label htmlFor="admin-title" className="field-label mb-1.5">
          Role title
        </label>
        <input
          id="admin-title"
          className="input"
          value={form.title}
          onChange={(event) => update("title", event.target.value)}
          placeholder="Junior Data Analyst"
          required
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="admin-company" className="field-label mb-1.5">
            Company
          </label>
          <input
            id="admin-company"
            className="input"
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
            placeholder="Company name"
            required
          />
        </div>
        <div>
          <label htmlFor="admin-location" className="field-label mb-1.5">
            Location
          </label>
          <input
            id="admin-location"
            className="input"
            value={form.location}
            onChange={(event) => update("location", event.target.value)}
            placeholder="Remote / Mumbai"
            required
          />
        </div>
        <div>
          <label htmlFor="admin-type" className="field-label mb-1.5">
            Role type
          </label>
          <SelectMenu
            id="admin-type"
            name="type"
            variant="input"
            value={form.type}
            onChange={(value) => update("type", value)}
            options={JOB_TYPES.map((type) => ({
              value: type,
              label: type,
            }))}
          />
        </div>
        <div>
          <label htmlFor="admin-salary" className="field-label mb-1.5">
            Salary (INR)
          </label>
          <input
            id="admin-salary"
            type="number"
            min={0}
            step={1}
            className="input"
            value={form.salary}
            onChange={(event) => update("salary", event.target.value)}
            placeholder="600000"
            required
          />
        </div>
      </div>
      <div>
        <label htmlFor="admin-external-url" className="field-label mb-1.5">
          External application URL
        </label>
        <input
          id="admin-external-url"
          type="url"
          className="input"
          value={form.externalUrl}
          onChange={(event) => update("externalUrl", event.target.value)}
          placeholder="https://company.com/careers/role-id"
          required
        />
      </div>
      <div>
        <label htmlFor="admin-description" className="field-label mb-1.5">
          Role description
        </label>
        <textarea
          id="admin-description"
          className="input min-h-32 resize-y"
          value={form.description}
          onChange={(event) => update("description", event.target.value)}
          placeholder="What the role is, who it suits, and what to expect."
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
      {success && (
        <p
          role="status"
          className="border-2 border-ink bg-mark/50 px-3 py-2 text-sm font-semibold"
        >
          External role pinned to the board.
        </p>
      )}

      <button type="submit" className="btn-stamp" disabled={loading}>
        {loading ? "Pinning…" : "Pin external role"}
      </button>
    </form>
  );
}
