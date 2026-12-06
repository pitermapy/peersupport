"use client";

import { useState } from "react";
import {
  CalendarDays,
  Flame,
  Lightbulb,
  PawPrint,
  Plus,
  Quote as QuoteIcon,
  Sparkles,
  Sun,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Button, Card, Input, Modal, SectionTitle } from "@/components/ui/primitives";
import { BreathingExercise } from "./BreathingExercise";
import {
  computeStreak,
  cn,
  daysLabel,
  daysUntil,
  dayOfYear,
  formatDate,
  formatLongToday,
  isoDate,
  uid,
} from "@/lib/utils";
import type { Countdown } from "@/lib/types";

export function HomeView() {
  const { data, update, notify } = useApp();
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  const now = new Date();
  const dayIndex = dayOfYear(now);
  const quote = data.quotes.length > 0 ? data.quotes[dayIndex % data.quotes.length] : null;
  const fact = data.facts.length > 0 ? data.facts[dayIndex % data.facts.length] : null;
  const streak = computeStreak(data.journal, now);
  const wroteToday = data.journal.some((entry) => entry.date === isoDate(now));

  const hour = now.getHours();
  const greeting = hour < 12 ? "Dzień dobry" : hour < 18 ? "Miłego popołudnia" : "Dobry wieczór";

  const addCountdown = () => {
    if (!name.trim() || !date) return;
    const item: Countdown = { id: uid("cd"), name: name.trim(), date };
    update((prev) => ({ ...prev, customCountdowns: [...prev.customCountdowns, item] }));
    setName("");
    setDate("");
    setFormOpen(false);
    notify("Odliczanie dodane");
  };

  const removeCountdown = (id: string) => {
    update((prev) => ({ ...prev, customCountdowns: prev.customCountdowns.filter((c) => c.id !== id) }));
    notify("Odliczanie usunięte", "info");
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      <Card className="relative overflow-hidden bg-linear-to-br from-primary-soft/80 via-surface to-accent-soft/70">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium capitalize text-muted">{formatLongToday(now)}</p>
            <h1 className="mt-1 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{greeting}</h1>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Jesteś tutaj we właściwym miejscu. Małe kroki też się liczą. Zacznij od jednego spokojnego oddechu,
              a potem zobacz, co dziś możesz dla siebie zrobić.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:justify-end">
            <StatChip icon={Flame} label="Passa" value={`${streak} ${daysLabel(streak)}`} />
            <StatChip icon={Sparkles} label="Punkty" value={String(data.points)} />
            <StatChip icon={Sun} label="Dziś" value={wroteToday ? "Wpis gotowy" : "Czeka na wpis"} />
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="flex flex-col justify-between gap-6 lg:col-span-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <QuoteIcon size={18} strokeWidth={2.2} />
            Motto dnia
          </div>
          {quote ? (
            <blockquote>
              <p className="text-xl font-semibold leading-relaxed tracking-tight sm:text-2xl">„{quote.text}”</p>
              <footer className="mt-4 text-sm text-muted">— {quote.author}</footer>
            </blockquote>
          ) : (
            <p className="text-muted">Brak mott. Dodaj je w panelu administratora.</p>
          )}
        </Card>

        <Card className="flex flex-col gap-4 bg-accent-soft/50 lg:col-span-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-fg/80">
            <Lightbulb size={18} strokeWidth={2.2} className="text-primary" />
            Ciekawostka dnia
          </div>
          {fact ? (
            <div className="space-y-2">
              <h3 className="text-lg font-bold tracking-tight">{fact.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg/80">{fact.text}</p>
            </div>
          ) : (
            <p className="text-muted">Brak ciekawostek. Dodaj je w panelu administratora.</p>
          )}
        </Card>
      </div>

      <section className="space-y-3">
        <SectionTitle
          icon={CalendarDays}
          title="Odliczanie"
          description="Najważniejsze terminy w jednym miejscu."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.mainCountdowns.map((c) => (
            <CountdownTile
              key={c.id}
              name={c.name}
              date={c.date}
              icon={c.id === "olx" ? PawPrint : Sun}
            />
          ))}
          {data.customCountdowns.map((c) => (
            <CountdownTile
              key={c.id}
              name={c.name}
              date={c.date}
              icon={CalendarDays}
              onDelete={() => removeCountdown(c.id)}
            />
          ))}
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="flex min-h-44 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-primary/30 bg-surface/40 p-5 text-primary transition hover:bg-primary-soft/50 active:scale-[0.98]"
          >
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft">
              <Plus size={22} />
            </span>
            <span className="font-semibold">Dodaj własne odliczanie</span>
          </button>
        </div>
      </section>

      <BreathingExercise />

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Nowe odliczanie">
        <div className="space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Nazwa wydarzenia</span>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Na przykład: Egzamin z historii"
              maxLength={60}
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold">Data</span>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <Button className="w-full" onClick={addCountdown} disabled={!name.trim() || !date}>
            <Plus size={18} />
            Dodaj odliczanie
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function StatChip({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface-solid/80 px-3.5 py-2.5 sm:px-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
        <Icon size={16} strokeWidth={2.2} />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</span>
        <span className="block truncate text-sm font-bold">{value}</span>
      </span>
    </div>
  );
}

function CountdownTile({
  name,
  date,
  icon: Icon,
  onDelete,
}: {
  name: string;
  date: string;
  icon: LucideIcon;
  onDelete?: () => void;
}) {
  const days = daysUntil(date);
  const isToday = days === 0;
  const past = days < 0;
  const absolute = Math.abs(days);

  return (
    <Card className="flex flex-col justify-between gap-5 transition duration-300 hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-soft text-primary">
          <Icon size={20} strokeWidth={2.2} />
        </span>
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Usuń odliczanie: ${name}`}
            className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-danger-soft hover:text-danger"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
      <div>
        <p className="text-sm font-semibold text-muted">{name}</p>
        <p className="mt-1 flex items-baseline gap-2">
          <span className={cn("font-extrabold tracking-tight tabular-nums", isToday ? "text-3xl" : "text-4xl")}>
            {isToday ? "Dziś" : absolute}
          </span>
          {!isToday && (
            <span className="text-sm font-medium text-muted">
              {past ? "temu" : daysLabel(absolute)}
            </span>
          )}
        </p>
        <p className="mt-1 text-xs text-muted">{formatDate(date)}</p>
      </div>
    </Card>
  );
}
