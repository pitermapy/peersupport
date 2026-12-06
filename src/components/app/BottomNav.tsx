"use client";

import { BookOpen, CalendarDays, ClipboardCheck, Home, PawPrint, type LucideIcon } from "lucide-react";
import { useApp } from "./AppProvider";
import type { TabId } from "@/lib/types";
import { cn } from "@/lib/utils";

const ITEMS: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Start", icon: Home },
  { id: "quiz", label: "Test", icon: ClipboardCheck },
  { id: "journal", label: "Dziennik", icon: BookOpen },
  { id: "pet", label: "Zwierzak", icon: PawPrint },
  { id: "schedule", label: "Grafik", icon: CalendarDays },
];

export function BottomNav() {
  const { tab, setTab } = useApp();

  return (
    <nav
      aria-label="Główna nawigacja"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-lg rounded-3xl border border-line bg-surface/80 p-1.5 shadow-[0_18px_50px_-18px_var(--shadow)] backdrop-blur-md sm:bottom-5"
    >
      <ul className="grid grid-cols-5 gap-1">
        {ITEMS.map((item) => {
          const active = tab === item.id;
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setTab(item.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex w-full flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] font-semibold transition-all duration-300 active:scale-95",
                  active ? "bg-primary-soft text-primary" : "text-muted hover:text-fg",
                )}
              >
                <Icon
                  size={20}
                  strokeWidth={active ? 2.4 : 2}
                  className={cn("transition-transform duration-300", active && "-translate-y-0.5 scale-110")}
                />
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
