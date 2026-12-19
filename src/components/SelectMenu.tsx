"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectOption = { value: string; label: string };

type Props = {
  name: string;
  options: SelectOption[];
  id?: string;
  variant?: "slip" | "input";
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  ariaLabel?: string;
};

export default function SelectMenu({
  name,
  options,
  id,
  variant = "slip",
  value,
  defaultValue,
  onChange,
  ariaLabel,
}: Props) {
  const generatedId = useId();
  const buttonId = id ?? `select-${generatedId}`;
  const listboxId = `${buttonId}-listbox`;
  const rootRef = useRef<HTMLDivElement>(null);
  const [uncontrolled, setUncontrolled] = useState(
    defaultValue ?? options[0]?.value ?? ""
  );
  const [open, setOpen] = useState(false);
  const current = value !== undefined ? value : uncontrolled;
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === current)
  );
  const [activeIndex, setActiveIndex] = useState(selectedIndex);
  const [placement, setPlacement] = useState<"down" | "up">("down");

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  function commit(next: string) {
    if (value === undefined) setUncontrolled(next);
    onChange?.(next);
    setOpen(false);
  }

  function openMenu() {
    setActiveIndex(selectedIndex);
    const rect = rootRef.current?.getBoundingClientRect();
    if (rect) {
      const menuHeight = Math.min(options.length * 44 + 8, 256);
      const spaceBelow = window.innerHeight - rect.bottom;
      setPlacement(
        spaceBelow < menuHeight + 12 && rect.top > menuHeight + 12 ? "up" : "down"
      );
    }
    setOpen(true);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        openMenu();
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(options.length - 1, index + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      commit(options[activeIndex]?.value ?? "");
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  const currentLabel =
    options.find((option) => option.value === current)?.label ??
    options[0]?.label ??
    "";

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      <input type="hidden" name={name} value={current} />
      <button
        id={buttonId}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={
          open ? `${listboxId}-option-${activeIndex}` : undefined
        }
        onClick={() => (open ? setOpen(false) : openMenu())}
        className={cn(
          variant === "slip"
            ? "flex w-full items-center justify-between gap-2 bg-transparent pr-6 text-left font-display text-lg tracking-wide uppercase outline-none"
            : "input flex cursor-pointer items-center justify-between gap-2 text-left",
          open && "text-ink"
        )}
      >
        <span className="truncate">{currentLabel}</span>
        <ChevronDown
          className={cn(
            "pointer-events-none size-4 shrink-0 transition-transform duration-150",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-labelledby={buttonId}
          className={cn(
            "absolute right-0 left-0 z-40 max-h-64 overflow-auto border-2 border-ink bg-paper-light shadow-sheet",
            placement === "up" ? "bottom-[calc(100%+4px)]" : "top-[calc(100%+4px)]",
            variant === "slip" && "min-w-52"
          )}
        >
          {options.map((option, index) => {
            const selected = option.value === current;
            const active = index === activeIndex;
            return (
              <div
                key={option.value || "all"}
                id={`${listboxId}-option-${index}`}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => commit(option.value)}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-sm font-semibold transition-colors",
                  active ? "bg-ink text-paper" : "text-ink",
                  variant === "slip" && "font-display text-base tracking-wide uppercase"
                )}
              >
                <span>{option.label}</span>
                {selected && (
                  <Check
                    className={cn(
                      "size-4 shrink-0",
                      active ? "text-mark" : "text-stamp"
                    )}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
