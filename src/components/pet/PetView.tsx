"use client";

import { useState, type ReactNode } from "react";
import { Check, Crown, Flower2, GraduationCap, Glasses, Lock, PawPrint, Shirt, Sparkles, Wind, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Button, Card, SectionTitle } from "@/components/ui/primitives";
import { PetSvg } from "./PetSvg";
import type { AccessorySlot, PetSpecies, ShopItem } from "@/lib/types";
import { cn } from "@/lib/utils";

const PET_IDS: PetSpecies[] = ["cat", "fox", "owl", "bear"];

const ACCESSORY_ICONS: Record<string, LucideIcon> = {
  beanie: GraduationCap,
  crown: Crown,
  bow: Flower2,
  glasses: Glasses,
  scarf: Wind,
  hoodie: Shirt,
};

const SLOT_LABELS: Record<AccessorySlot, string> = {
  head: "Głowa",
  face: "Twarz",
  neck: "Szyja",
  body: "Tułów",
};

function asPetSpecies(id: string): PetSpecies {
  return PET_IDS.includes(id as PetSpecies) ? (id as PetSpecies) : "cat";
}

export function PetView() {
  const { data, update, notify } = useApp();
  const [mode, setMode] = useState<"wardrobe" | "shop">("wardrobe");

  const species = asPetSpecies(data.activePetId);
  const activePet = data.shopItems.find((i) => i.id === species);
  const owned = (id: string) => data.ownedItemIds.includes(id);
  const ownedPets = data.shopItems.filter((i) => i.kind === "pet" && owned(i.id));
  const ownedAccessories = data.shopItems.filter((i) => i.kind === "accessory" && owned(i.id));
  const equippedNames = (Object.entries(data.equipped) as [AccessorySlot, string | null][])
    .map(([slot, id]) => ({ slot, item: data.shopItems.find((i) => i.id === id) }))
    .filter((entry): entry is { slot: AccessorySlot; item: ShopItem } => Boolean(entry.item));

  const selectPet = (id: string) => {
    update((prev) => ({ ...prev, activePetId: id }));
  };

  const toggleEquip = (item: ShopItem) => {
    const slot = item.slot;
    if (!slot) return;
    const isOn = data.equipped[slot] === item.id;
    update((prev) => ({
      ...prev,
      equipped: { ...prev.equipped, [slot]: isOn ? null : item.id },
    }));
    notify(isOn ? `Zdjęto: ${item.name}` : `Założono: ${item.name}`, "info");
  };

  const buy = (item: ShopItem) => {
    if (owned(item.id)) return;
    if (data.points < item.price) {
      notify("Za mało punktów. Prowadź dziennik, aby je zdobywać.", "warning");
      return;
    }
    update((prev) => ({
      ...prev,
      points: prev.points - item.price,
      ownedItemIds: [...prev.ownedItemIds, item.id],
      activePetId: item.kind === "pet" ? item.id : prev.activePetId,
    }));
    notify(item.kind === "pet" ? `Nowy towarzysz: ${item.name}` : `Kupiono: ${item.name}`);
  };

  const shopPets = data.shopItems.filter((i) => i.kind === "pet" && !owned(i.id));
  const shopAccessories = data.shopItems.filter((i) => i.kind === "accessory" && !owned(i.id));

  return (
    <div className="space-y-5">
      <SectionTitle
        icon={PawPrint}
        eyebrow="Towarzysz"
        title="Twój zwierzak"
        description="Zdobywaj punkty, prowadząc dziennik. Za nie odblokujesz nowych towarzyszy i ubranka."
      />

      <Card className="relative overflow-hidden bg-linear-to-b from-primary-soft/70 via-surface to-surface">
        <div className="grid items-center gap-6 sm:grid-cols-2">
          <div className="relative mx-auto grid h-64 w-64 place-items-center">
            <div className="absolute inset-8 rounded-full bg-accent-soft/70 blur-2xl" />
            <PetSvg species={species} equipped={data.equipped} className="relative h-60 w-60 animate-float drop-shadow-[0_18px_20px_rgba(0,0,0,0.12)]" />
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-primary">Aktywny towarzysz</p>
              <h3 className="text-3xl font-extrabold tracking-tight">{activePet?.name ?? "Kot"}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{activePet?.description}</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface-solid/80 p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-primary">
                <Sparkles size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Dostępne punkty</p>
                <p className="text-2xl font-extrabold tabular-nums">{data.points}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {equippedNames.length === 0 ? (
                <span className="text-sm text-muted">Brak założonych ubranek.</span>
              ) : (
                equippedNames.map(({ slot, item }) => (
                  <span key={slot} className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                    {SLOT_LABELS[slot]}: {item.name}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-muted">Moi towarzysze</p>
        <div className="no-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1 pb-1">
          {ownedPets.map((pet) => {
            const active = pet.id === species;
            return (
              <button
                key={pet.id}
                type="button"
                onClick={() => selectPet(pet.id)}
                aria-pressed={active}
                className={cn(
                  "flex shrink-0 flex-col items-center gap-1 rounded-3xl border p-3 transition-all duration-300 active:scale-95",
                  active ? "border-primary bg-primary-soft" : "border-line bg-surface hover:border-primary/40",
                )}
              >
                <PetSvg species={asPetSpecies(pet.id)} className="h-16 w-16" />
                <span className="text-xs font-semibold">{pet.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-surface/70 p-1.5">
        {(
          [
            { id: "wardrobe", label: "Szafa" },
            { id: "shop", label: "Sklep" },
          ] as const
        ).map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setMode(option.id)}
            aria-pressed={mode === option.id}
            className={cn(
              "rounded-xl py-2.5 text-sm font-semibold transition-all duration-300",
              mode === option.id ? "bg-primary text-primary-fg shadow-md" : "text-muted hover:text-fg",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {mode === "wardrobe" && (
        <section className="space-y-4">
          <p className="text-sm text-muted">
            Kliknij ubranko, aby je założyć lub zdjąć. Jedna rzecz z każdej kategorii może być założona naraz.
          </p>
          {ownedAccessories.length === 0 ? (
            <Card>
              <p className="text-sm text-muted">
                Szafa jest jeszcze pusta. Zajrzyj do sklepu, aby odblokować pierwsze ubranko.
              </p>
            </Card>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ownedAccessories.map((item) => {
                const Icon = ACCESSORY_ICONS[item.id] ?? Sparkles;
                const on = item.slot ? data.equipped[item.slot] === item.id : false;
                return (
                  <Card key={item.id} className="flex flex-col gap-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary-soft text-primary">
                        <Icon size={20} strokeWidth={2.1} />
                      </span>
                      {on && (
                        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-bold text-fg">
                          Na zwierzaku
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="mt-0.5 text-xs text-muted">{item.slot ? SLOT_LABELS[item.slot] : ""}</p>
                    </div>
                    <Button variant={on ? "soft" : "primary"} className="w-full" onClick={() => toggleEquip(item)}>
                      {on ? "Zdejmij" : "Załóż"}
                    </Button>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      )}

      {mode === "shop" && (
        <section className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-muted">Nowi towarzysze</p>
            {shopPets.length === 0 ? (
              <Card>
                <p className="text-sm text-muted">Masz już wszystkich towarzyszy ze sklepu.</p>
              </Card>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {shopPets.map((item) => (
                  <ShopCard
                    key={item.id}
                    item={item}
                    canAfford={data.points >= item.price}
                    onBuy={() => buy(item)}
                    preview={<PetSvg species={asPetSpecies(item.id)} className="h-20 w-20" />}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-muted">Ubranka i akcesoria</p>
            {shopAccessories.length === 0 ? (
              <Card>
                <p className="text-sm text-muted">Kupiłeś już wszystkie ubranka. Brawo!</p>
              </Card>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {shopAccessories.map((item) => {
                  const Icon = ACCESSORY_ICONS[item.id] ?? Sparkles;
                  return (
                    <ShopCard
                      key={item.id}
                      item={item}
                      canAfford={data.points >= item.price}
                      onBuy={() => buy(item)}
                      preview={
                        <span className="grid h-20 w-20 place-items-center rounded-3xl bg-primary-soft text-primary">
                          <Icon size={30} strokeWidth={2} />
                        </span>
                      }
                    />
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

function ShopCard({
  item,
  canAfford,
  onBuy,
  preview,
}: {
  item: ShopItem;
  canAfford: boolean;
  onBuy: () => void;
  preview: ReactNode;
}) {
  return (
    <Card className="flex items-center gap-4 p-4 sm:p-5">
      <div className="shrink-0">{preview}</div>
      <div className="min-w-0 flex-1 space-y-2">
        <div>
          <p className="font-bold">{item.name}</p>
          <p className="text-xs leading-relaxed text-muted">{item.description}</p>
        </div>
        <Button
          variant={canAfford ? "primary" : "soft"}
          onClick={onBuy}
          disabled={!canAfford}
          className="w-full px-4 py-2.5"
        >
          {canAfford ? <Check size={16} /> : <Lock size={16} />}
          {canAfford ? `Kup za ${item.price} pkt` : `Brakuje ${item.price} pkt`}
        </Button>
      </div>
    </Card>
  );
}
