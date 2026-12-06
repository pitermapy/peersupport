"use client";

import { useState } from "react";
import {
  BookOpen,
  CloudRain,
  Flame,
  Lightbulb,
  Meh,
  RefreshCw,
  Save,
  Smile,
  Sparkles,
  Sun,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Button, Card, SectionTitle, Textarea } from "@/components/ui/primitives";
import { WEEKDAYS_SHORT, addDays, cn, computeStreak, daysLabel, formatDate, isoDate, uid } from "@/lib/utils";
import type { JournalEntry, MoodId } from "@/lib/types";

export const MOOD_META: Record<MoodId, { label: string; icon: LucideIcon; tint: string }> = {
  great: { label: "Świetnie", icon: Sun, tint: "bg-accent-soft text-[#8a5a2f]" },
  good: { label: "Dobrze", icon: Smile, tint: "bg-primary-soft text-primary" },
  neutral: { label: "Obojętnie", icon: Meh, tint: "bg-bg-2 text-muted" },
  low: { label: "Smutno", icon: CloudRain, tint: "bg-primary-soft/60 text-primary" },
  tense: { label: "Napięcie", icon: Zap, tint: "bg-danger-soft text-danger" },
};

const MOOD_ORDER: MoodId[] = ["great", "good", "neutral", "low", "tense"];

export function JournalView() {
  const { data, update, notify } = useApp();
  const now = new Date();
  const todayIso = isoDate(now);
  const todayEntry = data.journal.find((e) => e.date === todayIso);

  const [mood, setMood] = useState<MoodId | null>(todayEntry?.mood ?? null);
  const [prompt, setPrompt] = useState<string>(
    todayEntry?.prompt ?? data.journalPrompts[0]?.text ?? "",
  );
  const [text, setText] = useState<string>(todayEntry?.text ?? "");

  const streak = computeStreak(data.journal, now);

  const week = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(now, i - 6);
    const iso = isoDate(date);
    return {
      iso,
      label: WEEKDAYS_SHORT[(date.getDay() + 6) % 7],
      entry: data.journal.find((e) => e.date === iso),
    };
  });

  const recent = [...data.journal].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

  const rotatePrompt = () => {
    if (data.journalPrompts.length === 0) return;
    const index = Math.floor(Math.random() * data.journalPrompts.length);
    setPrompt(data.journalPrompts[index].text);
  };

  const save = () => {
    if (!mood) {
      notify("Najpierw wybierz nastrój.", "warning");
      return;
    }
    if (!text.trim()) {
      notify("Napisz choć kilka słów.", "warning");
      return;
    }
    const isNew = !todayEntry;

    update((prev) => {
      const existing = prev.journal.find((e) => e.date === todayIso);
      const entry: JournalEntry = {
        id: existing?.id ?? uid("entry"),
        date: todayIso,
        mood,
        prompt: prompt || "Wpis swobodny",
        text: text.trim(),
        createdAt: Date.now(),
      };
      const journal = existing
        ? prev.journal.map((e) => (e.id === existing.id ? entry : e))
        : [entry, ...prev.journal];

      let points = prev.points;
      if (!existing) {
        const newStreak = computeStreak(journal, now);
        points += 10 + (newStreak >= 3 ? 5 : 0);
      }
      return { ...prev, journal, points };
    });

    notify(isNew ? "Wpis zapisany. Punkty dopisane do konta." : "Wpis został zaktualizowany.");
  };

  return (
    <div className="space-y-5">
      <SectionTitle
        icon={BookOpen}
        eyebrow="Notesik"
        title="Dziennik emocji"
        description="Jedno zdanie dziennie potrafi uporządkować cały dzień. Każdy wpis to punkty i kolejny dzień passy."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4 p-5">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-primary">
            <Flame size={22} strokeWidth={2.1} />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Passa</p>
            <p className="text-2xl font-extrabold tabular-nums">
              {streak} <span className="text-sm font-semibold text-muted">{daysLabel(streak)} z rzędu</span>
            </p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 p-5">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
            <Sparkles size={22} strokeWidth={2.1} />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Punkty</p>
            <p className="text-2xl font-extrabold tabular-nums">{data.points}</p>
          </div>
        </Card>
        <Card className="p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">Ostatnie 7 dni</p>
          <div className="flex items-center justify-between gap-1">
            {week.map((day) => {
              const MoodIcon = day.entry ? MOOD_META[day.entry.mood].icon : null;
              return (
                <div key={day.iso} className="flex flex-col items-center gap-1.5">
                  <span
                    className={cn(
                      "grid h-8 w-8 place-items-center rounded-full text-xs",
                      day.entry ? MOOD_META[day.entry.mood].tint : "border border-dashed border-muted/40 text-muted",
                    )}
                    title={day.entry ? MOOD_META[day.entry.mood].label : "Brak wpisu"}
                  >
                    {MoodIcon ? <MoodIcon size={15} strokeWidth={2.2} /> : null}
                  </span>
                  <span className="text-[10px] font-semibold text-muted">{day.label}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-primary">Dzisiejszy wpis</p>
            <p className="text-xs text-muted">{todayEntry ? "Edytujesz dzisiejszy wpis." : "Dodaj wpis na dziś (+10 pkt)."}</p>
          </div>
          <p className="text-xs text-muted">Passa z dodatkowym bonusem +5 pkt od 3. dnia</p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold">Jak się dzisiaj czujesz?</p>
          <div role="radiogroup" aria-label="Nastrój" className="grid grid-cols-5 gap-2">
            {MOOD_ORDER.map((id) => {
              const meta = MOOD_META[id];
              const Icon = meta.icon;
              const selected = mood === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setMood(id)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-2xl border px-1 py-3 text-center transition-all duration-300 active:scale-95",
                    selected
                      ? "border-primary bg-primary-soft shadow-[0_12px_24px_-16px_var(--shadow)]"
                      : "border-line bg-surface-solid/70 hover:border-primary/40",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-xl transition-transform duration-300",
                      meta.tint,
                      selected && "scale-110",
                    )}
                  >
                    <Icon size={20} strokeWidth={2.1} />
                  </span>
                  <span className="text-[11px] font-semibold leading-tight sm:text-xs">{meta.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Lightbulb size={16} className="text-primary" />
              Pytanie pomocnicze
            </p>
            <button
              type="button"
              onClick={rotatePrompt}
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary-soft"
            >
              <RefreshCw size={14} />
              Losuj
            </button>
          </div>
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {data.journalPrompts.map((p) => {
              const active = prompt === p.text;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPrompt(p.text)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-left text-xs font-semibold transition-all duration-300 active:scale-95 sm:text-sm",
                    active
                      ? "border-primary bg-primary text-primary-fg"
                      : "border-line bg-surface-solid/70 text-muted hover:text-fg",
                  )}
                >
                  {p.text}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <Textarea
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Napisz kilka zdań. Nikt tego nie oceni."
            className="text-[15px]"
          />
          <Button onClick={save} className="w-full sm:w-auto">
            <Save size={18} />
            {todayEntry ? "Zaktualizuj wpis" : "Zapisz wpis"}
          </Button>
        </div>
      </Card>

      <section className="space-y-3">
        <p className="text-sm font-semibold text-muted">Ostatnie wpisy</p>
        {recent.length === 0 ? (
          <Card>
            <p className="text-sm text-muted">Dziennik jest pusty. Pierwszy wpis otworzy Twoją passę.</p>
          </Card>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {recent.map((entry) => {
              const meta = MOOD_META[entry.mood];
              const Icon = meta.icon;
              return (
                <li key={entry.id}>
                  <Card className="h-full space-y-3 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-muted">{formatDate(entry.date)}</span>
                      <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", meta.tint)}>
                        <Icon size={13} strokeWidth={2.2} />
                        {meta.label}
                      </span>
                    </div>
                    <p className="text-xs italic text-primary">{entry.prompt}</p>
                    <p className="text-[15px] leading-relaxed text-fg/85">{entry.text}</p>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
