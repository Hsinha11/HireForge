"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { LocationSuggestion } from "@/lib/job-stats";
import { cn } from "@/lib/utils";

type Props = {
  suggestions: LocationSuggestion[];
  name?: string;
  id?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

export default function LocationInput({
  suggestions,
  name = "location",
  id,
  value,
  defaultValue = "",
  onChange,
  placeholder = "Bengaluru, remote…",
}: Props) {
  const generatedId = useId();
  const inputId = id ?? `search-location-${generatedId}`;
  const listboxId = `${inputId}-listbox`;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const current = value !== undefined ? value : uncontrolled;

  function update(next: string) {
    if (value === undefined) setUncontrolled(next);
    onChange?.(next);
  }

  const matches = useMemo(() => {
    const needle = current.trim().toLowerCase();
    if (!needle) return suggestions;

    const rank = (suggestion: LocationSuggestion) => {
      const label = suggestion.label.toLowerCase();
      if (label.startsWith(needle)) return 0;
      if (label.includes(needle)) return 1;
      if (suggestion.aliases.some((alias) => alias.startsWith(needle))) return 2;
      if (suggestion.aliases.some((alias) => alias.includes(needle))) return 3;
      return -1;
    };

    return suggestions
      .map((suggestion) => ({ suggestion, score: rank(suggestion) }))
      .filter((entry) => entry.score >= 0)
      .sort(
        (a, b) =>
          a.score - b.score ||
          a.suggestion.label.localeCompare(b.suggestion.label)
      )
      .map((entry) => entry.suggestion);
  }, [suggestions, current]);

  const expanded = open && matches.length > 0;

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  function choose(label: string) {
    update(label);
    setOpen(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!expanded) {
        setOpen(true);
        setActiveIndex(matches.length > 0 ? 0 : -1);
        return;
      }
      setActiveIndex((index) => (index + 1) % matches.length);
    } else if (event.key === "ArrowUp") {
      if (!expanded) return;
      event.preventDefault();
      setActiveIndex((index) =>
        index <= 0 ? matches.length - 1 : index - 1
      );
    } else if (event.key === "Enter") {
      if (expanded && activeIndex >= 0 && activeIndex < matches.length) {
        event.preventDefault();
        choose(matches[activeIndex].label);
      }
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        name={name}
        value={current}
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={listboxId}
        aria-activedescendant={
          expanded && activeIndex >= 0
            ? `${listboxId}-option-${activeIndex}`
            : undefined
        }
        onChange={(event) => {
          update(event.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        className="w-full bg-transparent font-display text-lg tracking-wide uppercase outline-none placeholder:text-ink/65"
      />

      {expanded && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Location suggestions"
          className="absolute top-[calc(100%+12px)] right-0 left-0 z-40 max-h-64 overflow-auto border-2 border-ink bg-paper-light shadow-sheet"
        >
          {matches.map((suggestion, index) => (
            <div
              key={suggestion.label}
              id={`${listboxId}-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(suggestion.label)}
              className={cn(
                "flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 font-display text-base tracking-wide uppercase transition-colors",
                index === activeIndex ? "bg-ink text-paper" : "text-ink"
              )}
            >
              <span>{suggestion.label}</span>
              <span
                className={cn(
                  "font-sans text-[10px] font-bold tracking-[0.12em]",
                  index === activeIndex ? "text-mark" : "text-ink/50"
                )}
                aria-hidden="true"
              >
                {suggestion.label.startsWith("Remote") ? "Anywhere" : "City"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
