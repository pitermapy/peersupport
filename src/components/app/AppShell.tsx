"use client";

import { AlertTriangle, CheckCircle2, Info, Sprout, X } from "lucide-react";
import { useApp, type Tone, type ToastItem } from "./AppProvider";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";
import { HomeView } from "@/components/home/HomeView";
import { QuizView } from "@/components/quiz/QuizView";
import { JournalView } from "@/components/journal/JournalView";
import { PetView } from "@/components/pet/PetView";
import { ScheduleView } from "@/components/schedule/ScheduleView";
import { AdminRoot } from "@/components/admin/AdminPanel";
import { cn } from "@/lib/utils";

export function AppShell() {
  const { ready, tab, toasts, dismissToast } = useApp();

  if (!ready) {
    return (
      <div className="grid min-h-dvh place-items-center px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="grid h-16 w-16 animate-pulse-soft place-items-center rounded-3xl bg-primary-soft text-primary">
            <Sprout size={30} strokeWidth={2.2} />
          </div>
          <p className="text-sm font-medium text-muted">Przygotowuję Twoją przestrzeń...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh pb-32 sm:pb-36">
      <Header />

      <main className="mx-auto w-full max-w-6xl px-4 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        <div key={tab} className="animate-fade-up">
          {tab === "home" && <HomeView />}
          {tab === "quiz" && <QuizView />}
          {tab === "journal" && <JournalView />}
          {tab === "pet" && <PetView />}
          {tab === "schedule" && <ScheduleView />}
        </div>
      </main>

      <BottomNav />
      <AdminRoot />
      <Toaster toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

const TONE_STYLES: Record<Tone, { icon: typeof Info; className: string }> = {
  success: { icon: CheckCircle2, className: "bg-primary-soft text-primary" },
  info: { icon: Info, className: "bg-accent-soft text-fg" },
  warning: { icon: AlertTriangle, className: "bg-danger-soft text-danger" },
};

function Toaster({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 top-20 z-[80] flex flex-col items-center gap-2 sm:left-auto sm:right-6 sm:w-96 sm:items-stretch"
    >
      {toasts.map((toast) => {
        const style = TONE_STYLES[toast.tone];
        const Icon = style.icon;
        return (
          <div
            key={toast.id}
            className="glass-card pointer-events-auto flex w-full animate-toast items-start gap-3 rounded-2xl bg-surface-solid p-4 shadow-[0_20px_50px_-20px_var(--shadow)]"
          >
            <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl", style.className)}>
              <Icon size={18} />
            </span>
            <p className="min-w-0 flex-1 pt-1.5 text-sm font-medium leading-snug text-fg">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Zamknij powiadomienie"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition hover:bg-line hover:text-fg"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
