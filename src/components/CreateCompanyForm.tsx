"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export default function CreateCompanyForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    website: "",
    location: "",
    employees: "",
    tags: "",
    description: "",
  });
  const [slugEdited, setSlugEdited] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field: keyof typeof form, value: string) {
    setForm((current) => {
      if (field === "name" && !slugEdited) {
        return { ...current, name: value, slug: toSlug(value) };
      }
      return { ...current, [field]: value };
    });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/companies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          tags: form.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
        }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Failed to create company");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error — could not create the profile. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company-name" className="field-label mb-1.5">
            Company name
          </label>
          <input
            id="company-name"
            className="input"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Kettle Labs"
            required
          />
        </div>
        <div>
          <label htmlFor="company-slug" className="field-label mb-1.5">
            Board URL
          </label>
          <input
            id="company-slug"
            className="input"
            value={form.slug}
            onChange={(event) => {
              setSlugEdited(true);
              update("slug", toSlug(event.target.value));
            }}
            placeholder="kettle-labs"
            pattern="[a-z0-9-]+"
            required
          />
          <p className="mt-1 text-xs text-ink/70">
            Lowercase letters, numbers and hyphens only.
          </p>
        </div>
        <div>
          <label htmlFor="company-website" className="field-label mb-1.5">
            Website
          </label>
          <input
            id="company-website"
            type="url"
            className="input"
            value={form.website}
            onChange={(event) => update("website", event.target.value)}
            placeholder="https://kettlelabs.in"
            required
          />
        </div>
        <div>
          <label htmlFor="company-location" className="field-label mb-1.5">
            Location
          </label>
          <input
            id="company-location"
            className="input"
            value={form.location}
            onChange={(event) => update("location", event.target.value)}
            placeholder="Bengaluru"
            required
          />
        </div>
        <div>
          <label htmlFor="company-employees" className="field-label mb-1.5">
            Team size
          </label>
          <input
            id="company-employees"
            className="input"
            value={form.employees}
            onChange={(event) => update("employees", event.target.value)}
            placeholder="11–50"
            required
          />
        </div>
        <div>
          <label htmlFor="company-tags" className="field-label mb-1.5">
            Tags (comma separated)
          </label>
          <input
            id="company-tags"
            className="input"
            value={form.tags}
            onChange={(event) => update("tags", event.target.value)}
            placeholder="SaaS, Fintech, Design"
          />
        </div>
      </div>
      <div>
        <label htmlFor="company-description" className="field-label mb-1.5">
          What the company does
        </label>
        <textarea
          id="company-description"
          className="input min-h-32 resize-y"
          value={form.description}
          onChange={(event) => update("description", event.target.value)}
          placeholder="Two or three plain sentences about the product, the team and what early-career hires work on."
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

      <button type="submit" className="btn-stamp" disabled={loading}>
        {loading ? "Pinning…" : "Pin company to the board"}
      </button>
    </form>
  );
}
