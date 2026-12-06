"use client";

import { useState } from "react";
import { Lock, ShieldCheck, X } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Button, Input, Modal } from "@/components/ui/primitives";
import {
  CountersEditor,
  JournalShopEditor,
  QuizEditor,
  QuotesEditor,
  ScheduleEditor,
  SettingsEditor,
} from "./AdminSections";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "quotes", label: "Motta i ciekawostki" },
  { id: "counters", label: "Liczniki" },
  { id: "schedule", label: "Harmonogram" },
  { id: "quiz", label: "Quiz" },
  { id: "journal", label: "Dziennik i sklep" },
  { id: "settings", label: "Ustawienia" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

export function AdminRoot() {
  const { adminOpen, adminUnlocked } = useApp();
  if (!adminOpen) return null;
  return adminUnlocked ? <AdminPanel /> : <PinGate />;
}

function PinGate() {
  const { data, setAdminUnlocked, closeAdmin, notify } = useApp();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const submit = () => {
    if (pin === data.adminPin) {
      setAdminUnlocked(true);
      setPin("");
      setError(false);
      notify("Panel administratora odblokowany", "info");
    } else {
      setError(true);
      setPin("");
    }
  };

  return (
    <Modal open onClose={closeAdmin} title="Panel administratora">
      <div className="space-y-5">
        <div className="flex items-start gap-3 rounded-2xl bg-primary-soft/60 p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-primary" />
          <div className="space-y-1 text-sm leading-relaxed text-fg/80">
            <p>Wpisz kod PIN, aby zarządzać treściami aplikacji.</p>
            <p className="text-xs text-muted">Domyślny kod to 1234. Możesz go zmienić w panelu, w sekcji Ustawienia.</p>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="space-y-4"
        >
          <Input
            aria-label="Kod PIN"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            value={pin}
            onChange={(e) => {
              setPin(e.target.value.replace(/\D/g, ""));
              setError(false);
            }}
            placeholder="••••"
            className="text-center text-2xl tracking-[0.6em]"
          />
          {error && (
            <p role="alert" className="text-center text-sm font-semibold text-danger">
              Nieprawidłowy kod PIN. Spróbuj ponownie.
            </p>
          )}
          <Button type="submit" className="w-full" disabled={pin.length !== 4}>
            <Lock size={16} />
            Odblokuj panel
          </Button>
        </form>
      </div>
    </Modal>
  );
}

function AdminPanel() {
  const { closeAdmin } = useApp();
  const [section, setSection] = useState<SectionId>("quotes");

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-bg animate-fade-in">
      <div className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary-soft text-primary">
              <ShieldCheck size={20} />
            </span>
            <div className="leading-tight">
              <p className="font-bold">Panel administratora</p>
              <p className="text-xs text-muted">Zmiany zapisują się od razu</p>
            </div>
          </div>
          <Button variant="soft" onClick={closeAdmin} className="px-4 py-2.5">
            <X size={16} />
            Zamknij
          </Button>
        </div>
        <div className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6 lg:px-8">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSection(s.id)}
              aria-pressed={section === s.id}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 active:scale-95",
                section === s.id
                  ? "border-primary bg-primary text-primary-fg shadow-md"
                  : "border-line bg-surface text-muted hover:text-fg",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div key={section} className="animate-fade-up">
          {section === "quotes" && <QuotesEditor />}
          {section === "counters" && <CountersEditor />}
          {section === "schedule" && <ScheduleEditor />}
          {section === "quiz" && <QuizEditor />}
          {section === "journal" && <JournalShopEditor />}
          {section === "settings" && <SettingsEditor />}
        </div>
      </main>
    </div>
  );
}
