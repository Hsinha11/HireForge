"use client";

import LocationInput from "@/components/LocationInput";
import SelectMenu from "@/components/SelectMenu";
import type { LocationSuggestion } from "@/lib/job-stats";
import { JOB_TYPES } from "@/lib/types";

type Props = {
  q?: string;
  location?: string;
  type?: string;
  suggestions: LocationSuggestion[];
  onQueryChange?: (value: string) => void;
  onLocationChange?: (value: string) => void;
  onTypeChange?: (value: string) => void;
};

const typeOptions = [
  { value: "", label: "All roles" },
  ...JOB_TYPES.map((type) => ({ value: type, label: type })),
];

export default function SearchSlip({
  q = "",
  location = "",
  type = "",
  suggestions,
  onQueryChange,
  onLocationChange,
  onTypeChange,
}: Props) {
  const controlled = Boolean(onQueryChange || onLocationChange || onTypeChange);

  return (
    <form
      action="/jobs"
      method="get"
      onSubmit={controlled ? (event) => event.preventDefault() : undefined}
      className="mt-6 grid border-2 border-dashed border-ink/50 bg-paper-light sm:grid-cols-[1.2fr_.85fr_.85fr_auto]"
      role="search"
    >
      <label className="flex flex-col gap-1 border-b-2 border-dashed border-ink/35 px-4 py-3 sm:border-r-2 sm:border-b-0">
        <span className="field-label">Role or skill</span>
        <input
          type="search"
          name="q"
          {...(controlled
            ? {
                value: q,
                onChange: (event) => onQueryChange?.(event.target.value),
              }
            : { defaultValue: q })}
          placeholder="Frontend, design…"
          className="w-full bg-transparent font-display text-lg tracking-wide uppercase outline-none placeholder:text-ink/65"
        />
      </label>
      <div className="flex flex-col gap-1 border-b-2 border-dashed border-ink/35 px-4 py-3 sm:border-r-2 sm:border-b-0">
        <label htmlFor="search-location" className="field-label">
          Location
        </label>
        <LocationInput
          id="search-location"
          name="location"
          value={controlled ? location : undefined}
          defaultValue={location}
          onChange={controlled ? onLocationChange : undefined}
          suggestions={suggestions}
        />
      </div>
      <div className="flex flex-col gap-1 border-b-2 border-dashed border-ink/35 px-4 py-3 sm:border-r-2 sm:border-b-0">
        <span className="field-label">Role type</span>
        <SelectMenu
          name="type"
          value={controlled ? type : undefined}
          defaultValue={type}
          onChange={controlled ? onTypeChange : undefined}
          options={typeOptions}
          ariaLabel="Role type"
          variant="slip"
        />
      </div>
      <button
        type="submit"
        className="cursor-pointer bg-ink px-6 py-4 font-display text-xl tracking-wide text-paper uppercase transition-colors hover:bg-[#2e2a20]"
      >
        Search
      </button>
    </form>
  );
}
