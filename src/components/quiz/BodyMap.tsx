"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { Check } from "lucide-react";
import { BODY_ZONES } from "@/lib/defaults";
import { cn } from "@/lib/utils";
import type { BodyZoneId } from "@/lib/types";

const ZONE_SHAPES: Record<BodyZoneId, ReactNode> = {
  head: <ellipse cx="100" cy="40" rx="27" ry="31" />,
  shoulders: <path d="M62 84 Q100 74 138 84 L146 114 L54 114 Z" />,
  chest: <path d="M60 116 L140 116 L138 170 L62 170 Z" />,
  stomach: <path d="M62 174 L138 174 L136 222 L64 222 Z" />,
  hands: (
    <>
      <circle cx="35" cy="268" r="15" />
      <circle cx="165" cy="268" r="15" />
    </>
  ),
};

interface BodyMapProps {
  selected: BodyZoneId[];
  onToggle: (id: BodyZoneId) => void;
}

export function BodyMap({ selected, onToggle }: BodyMapProps) {
  const handleKey = (event: KeyboardEvent<SVGGElement>, id: BodyZoneId) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle(id);
    }
  };

  return (
    <div className="grid items-center gap-6 md:grid-cols-2">
      <div className="mx-auto w-full max-w-[220px]">
        <svg viewBox="0 0 200 350" className="h-auto w-full" role="group" aria-label="Interaktywna mapa ciała">
          <g className="fill-primary-soft stroke-primary/30" strokeWidth={1.5}>
            <ellipse cx="100" cy="40" rx="27" ry="31" />
            <rect x="90" y="66" width="20" height="18" rx="6" />
            <path d="M58 96 Q100 80 142 96 L146 228 Q100 240 54 228 Z" />
            <path d="M58 102 L36 186 L26 254 L44 258 L62 184 Z" />
            <path d="M142 102 L164 186 L174 254 L156 258 L138 184 Z" />
            <path d="M56 224 L54 340 L84 340 L98 236 Z" />
            <path d="M144 224 L146 340 L116 340 L102 236 Z" />
          </g>

          {BODY_ZONES.map((zone) => {
            const on = selected.includes(zone.id);
            return (
              <g
                key={zone.id}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={zone.label}
                onClick={() => onToggle(zone.id)}
                onKeyDown={(event) => handleKey(event, zone.id)}
                strokeWidth={2}
                className={cn(
                  "cursor-pointer outline-none transition-all duration-500 focus-visible:stroke-primary",
                  on ? "fill-accent/85 stroke-accent" : "fill-transparent stroke-transparent hover:fill-primary/20",
                )}
              >
                {ZONE_SHAPES[zone.id]}
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="grid gap-2.5">
        {BODY_ZONES.map((zone) => {
          const on = selected.includes(zone.id);
          return (
            <li key={zone.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onToggle(zone.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 active:scale-[0.98]",
                  on ? "border-accent bg-accent-soft" : "border-line bg-surface-solid/70 hover:border-primary/40",
                )}
              >
                <span
                  className={cn(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-lg border-2 transition-colors",
                    on ? "border-primary bg-primary text-primary-fg" : "border-muted/40",
                  )}
                >
                  {on && <Check size={14} strokeWidth={3} />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold">{zone.label}</span>
                  <span className="block text-xs text-muted">{zone.hint}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
