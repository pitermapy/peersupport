"use client";

import { useEffect, useState } from "react";
import { Bell, BellOff, Pause, Play, RotateCcw, Wind } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Button, Card, Input, SectionTitle } from "@/components/ui/primitives";
import { cn, isoDate, nowMinutes, timeToMinutes } from "@/lib/utils";

const PHASES = [
  { label: "Wdech", scale: 1 },
  { label: "Wstrzymaj", scale: 1 },
  { label: "Wydech", scale: 0.55 },
  { label: "Wstrzymaj", scale: 0.55 },
] as const;

const SECONDS_PER_PHASE = 4;

export function BreathingExercise() {
  const { data, update, notify } = useApp();
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const intervalId = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(intervalId);
  }, [running]);

  const phase = PHASES[Math.floor(tick / SECONDS_PER_PHASE) % PHASES.length];
  const secondsLeft = SECONDS_PER_PHASE - (tick % SECONDS_PER_PHASE);
  const cycles = Math.floor(tick / (SECONDS_PER_PHASE * PHASES.length));
  const scale = running ? phase.scale : 0.8;

  const reset = () => {
    setRunning(false);
    setTick(0);
  };

  const { reminder } = data;

  const toggleReminder = () => {
    update((prev) => ({ ...prev, reminder: { ...prev.reminder, enabled: !prev.reminder.enabled } }));
  };

  const changeTime = (time: string) => {
    const now = new Date();
    const alreadyPassed = nowMinutes(now) >= timeToMinutes(time);
    update((prev) => ({
      ...prev,
      reminder: {
        ...prev.reminder,
        time,
        lastNotifiedDate: alreadyPassed ? isoDate(now) : null,
      },
    }));
    notify(`Przypomnienie ustawione na ${time}`);
  };

  return (
    <Card className="grid gap-8 lg:grid-cols-5 lg:items-center">
      <div className="space-y-6 lg:col-span-3">
        <SectionTitle
          icon={Wind}
          eyebrow="Szybki reset"
          title="Oddech pudełkowy 4-4-4-4"
          description="Wdech, zatrzymanie, wydech i kolejne zatrzymanie, po cztery sekundy każdy. Podążaj za kołem."
        />

        <div className="relative mx-auto grid h-64 w-64 place-items-center sm:h-72 sm:w-72">
          <div className="absolute inset-0 rounded-full bg-primary-soft/70 blur-2xl" />
          <div className="absolute inset-0 rounded-full border border-primary/25" />
          <div
            className="absolute inset-6 rounded-full bg-linear-to-br from-primary to-accent opacity-90 shadow-[0_20px_50px_-20px_var(--shadow)]"
            style={{ transform: `scale(${scale})`, transition: "transform 4000ms ease-in-out" }}
          />
        </div>

        <div className="text-center">
          <p className="text-sm font-semibold text-muted">{running ? phase.label : "Gotowy, gdy Ty będziesz"}</p>
          <p className="mt-1 text-4xl font-extrabold tabular-nums">{running ? secondsLeft : SECONDS_PER_PHASE}</p>
          <p className="mt-2 text-xs text-muted">Ukończone cykle: {cycles}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => setRunning((r) => !r)} className="min-w-40">
            {running ? <Pause size={18} /> : <Play size={18} />}
            {running ? "Pauza" : tick > 0 ? "Wznów" : "Start"}
          </Button>
          <Button variant="ghost" onClick={reset}>
            <RotateCcw size={16} />
            Reset
          </Button>
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-bg/60 p-5 lg:col-span-2">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-2xl",
                reminder.enabled ? "bg-primary-soft text-primary" : "bg-line text-muted",
              )}
            >
              {reminder.enabled ? <Bell size={18} /> : <BellOff size={18} />}
            </span>
            <div>
              <p className="font-bold">Przypomnienie o przerwie</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                Pojawi się w aplikacji o wybranej godzinie, gdy będzie otwarta.
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={reminder.enabled}
            aria-label="Włącz przypomnienie"
            onClick={toggleReminder}
            className={cn(
              "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300",
              reminder.enabled ? "bg-primary" : "bg-line",
            )}
          >
            <span
              className={cn(
                "absolute top-1 h-5 w-5 rounded-full bg-surface-solid shadow transition-all duration-300",
                reminder.enabled ? "left-6" : "left-1",
              )}
            />
          </button>
        </div>

        <label className="mt-5 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-muted">Godzina</span>
          <Input
            type="time"
            value={reminder.time}
            onChange={(e) => e.target.value && changeTime(e.target.value)}
            className="w-36 py-2.5"
          />
        </label>

        <p className="mt-5 rounded-2xl bg-accent-soft/60 p-4 text-sm leading-relaxed text-fg/80">
          Przerwa kilka razy dziennie obniża napięcie. Nawet minuta spokojnego oddechu może pomóc wrócić do
          równowagi.
        </p>
      </div>
    </Card>
  );
}
