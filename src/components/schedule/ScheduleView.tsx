"use client";

import { useState } from "react";
import { CalendarDays, Clock, GraduationCap, Info, MapPin, Sparkles, User } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Card, SectionTitle } from "@/components/ui/primitives";
import { WEEKDAYS_FULL, WEEKDAYS_SHORT, cn, nowMinutes, timeToMinutes, weekdayIndex } from "@/lib/utils";

export function ScheduleView() {
  const { data } = useApp();
  const now = new Date();
  const todayIndex = weekdayIndex(now);
  const [day, setDay] = useState<number>(todayIndex <= 4 ? todayIndex : 0);

  const currentMinutes = nowMinutes(now);
  const entries = data.schedule
    .filter((e) => e.day === day)
    .sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));

  return (
    <div className="space-y-5">
      <SectionTitle
        icon={CalendarDays}
        eyebrow="Peer Support"
        title="Harmonogram dyżurów"
        description="Kto dyżuruje, kiedy i gdzie. Podejdź do dyżurującej osoby podczas przerwy lub przyjdź w wyznaczone miejsce."
      />

      <Card className="space-y-4 p-4 sm:p-5">
        <div role="tablist" aria-label="Dzień tygodnia" className="grid grid-cols-5 gap-1.5 rounded-2xl bg-bg-2/70 p-1.5">
          {WEEKDAYS_SHORT.slice(0, 5).map((short, index) => {
            const active = day === index;
            return (
              <button
                key={short}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDay(index)}
                title={WEEKDAYS_FULL[index]}
                className={cn(
                  "rounded-xl py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95",
                  active ? "bg-primary text-primary-fg shadow-md" : "text-muted hover:text-fg",
                )}
              >
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{WEEKDAYS_FULL[index]}</span>
              </button>
            );
          })}
        </div>
        <p className="px-1 text-sm text-muted">
          {WEEKDAYS_FULL[day]}, {entries.length} {entries.length === 1 ? "dyżur" : "dyżury"}
        </p>
      </Card>

      {entries.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">Na ten dzień nie ma jeszcze dyżurów. Sprawdź inny dzień.</p>
        </Card>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {entries.map((entry) => {
            const live =
              todayIndex === entry.day &&
              currentMinutes >= timeToMinutes(entry.start) &&
              currentMinutes < timeToMinutes(entry.end);
            return (
              <li key={entry.id}>
                <Card className={cn("h-full space-y-4 p-5 transition-all duration-500", live && "ring-2 ring-primary/40")}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary">
                      <Clock size={14} />
                      {entry.start} – {entry.end}
                    </span>
                    {live && (
                      <span className="inline-flex animate-pulse-soft items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-semibold text-fg">
                        <Sparkles size={13} />
                        Dyżur trwa teraz
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">{entry.label}</p>
                    <p className="mt-1 flex items-center gap-2 text-lg font-bold tracking-tight">
                      <User size={18} className="shrink-0 text-primary" />
                      {entry.name}
                    </p>
                  </div>

                  <div className="grid gap-2 text-sm text-fg/80">
                    <span className="inline-flex items-center gap-2">
                      <GraduationCap size={16} className="shrink-0 text-muted" />
                      Klasa {entry.className}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={16} className="shrink-0 text-muted" />
                      {entry.place}
                    </span>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      <Card className="flex items-start gap-4 bg-accent-soft/40">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-surface-solid text-primary">
          <Info size={18} />
        </span>
        <div className="space-y-1">
          <p className="font-bold">Jak wygląda rozmowa?</p>
          <p className="text-sm leading-relaxed text-muted">
            Nie musisz się przygotowywać ani mówić wszystkiego naraz. Wystarczy, że powiesz, co Cię trapi. Rozmowa
            jest poufna, a osoba dyżurująca zna zasady, według których pomaga, i wie, kiedy zaprosić dorosłego.
          </p>
        </div>
      </Card>
    </div>
  );
}
