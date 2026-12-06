"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Lock, Palette, Sprout } from "lucide-react";
import { useApp } from "./AppProvider";
import type { ThemeId } from "@/lib/types";
import { cn } from "@/lib/utils";

const THEMES: { id: ThemeId; label: string; swatch: string; hint: string }[] = [
  { id: "sage", label: "Spokojna Szałwia", swatch: "#5f8f75", hint: "Domyślny" },
  { id: "sand", label: "Ciepły Piasek", swatch: "#c28a5e", hint: "Ciepły, łagodny" },
  { id: "blue", label: "Minimalistyczny Błękit", swatch: "#4f84b8", hint: "Chłodny, czysty" },
  { id: "navy", label: "Głęboki Granat", swatch: "#0e1828", hint: "Tryb ciemny" },
];

export function Header() {
  const { data, update, openAdmin } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);

  const setTheme = (id: ThemeId) => {
    update((prev) => ({ ...prev, theme: id }));
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary-soft text-primary">
            <Sprout size={20} strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <p className="text-base font-extrabold tracking-tight">Peer Support</p>
            <p className="text-xs text-muted">Wsparcie od uczniów dla uczniów</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div ref={wrapRef} className="relative">
            <button
              type="button"
              aria-label="Zmień motyw kolorystyczny"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center rounded-2xl border border-line bg-surface text-fg transition hover:scale-105 active:scale-95"
            >
              <Palette size={18} />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-12 z-50 w-64 origin-top-right animate-pop rounded-2xl border border-line bg-surface-solid p-2 shadow-[0_24px_60px_-20px_var(--shadow)]">
                <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-muted">
                  Motyw
                </p>
                <ul className="space-y-1">
                  {THEMES.map((theme) => {
                    const active = data.theme === theme.id;
                    return (
                      <li key={theme.id}>
                        <button
                          type="button"
                          onClick={() => setTheme(theme.id)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                            active ? "bg-primary-soft" : "hover:bg-line",
                          )}
                        >
                          <span
                            className="h-6 w-6 shrink-0 rounded-full border border-black/10 shadow-inner"
                            style={{ backgroundColor: theme.swatch }}
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold text-fg">{theme.label}</span>
                            <span className="block text-xs text-muted">{theme.hint}</span>
                          </span>
                          {active && <Check size={16} className="text-primary" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={openAdmin}
            aria-label="Panel administratora"
            title="Panel administratora"
            className="grid h-10 w-10 place-items-center rounded-2xl text-muted/80 transition hover:bg-line hover:text-fg"
          >
            <Lock size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
