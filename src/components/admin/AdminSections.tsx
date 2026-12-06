"use client";

import { useState, type ReactNode } from "react";
import { Info, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Button, Card, Input, Textarea, fieldClass } from "@/components/ui/primitives";
import { BODY_MAP_MAX } from "@/lib/defaults";
import { WEEKDAYS_FULL, formatDate, uid } from "@/lib/utils";
import type {
  Countdown,
  Fact,
  JournalPrompt,
  Quote,
  QuizQuestion,
  QuizResult,
  ScheduleEntry,
} from "@/lib/types";

const selectClass = `${fieldClass} py-3`;

function Block({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
        {description && <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>}
      </div>
      {children}
    </Card>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">{children}</span>;
}

function Row({ children }: { children: ReactNode }) {
  return <li className="space-y-3 rounded-2xl border border-line bg-bg/50 p-3 sm:p-4">{children}</li>;
}

function AddBox({ children }: { children: ReactNode }) {
  return <div className="space-y-2 rounded-2xl bg-primary-soft/40 p-3 sm:p-4">{children}</div>;
}

function DeleteBtn({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-muted transition hover:bg-danger-soft hover:text-danger"
    >
      <Trash2 size={16} />
    </button>
  );
}

export function QuotesEditor() {
  const { data, update, notify } = useApp();
  const [qText, setQText] = useState("");
  const [qAuthor, setQAuthor] = useState("");
  const [fTitle, setFTitle] = useState("");
  const [fText, setFText] = useState("");

  const addQuote = () => {
    if (!qText.trim()) return;
    const item: Quote = { id: uid("q"), text: qText.trim(), author: qAuthor.trim() || "Anonim" };
    update((prev) => ({ ...prev, quotes: [...prev.quotes, item] }));
    setQText("");
    setQAuthor("");
    notify("Motto dodane");
  };

  const patchQuote = (id: string, patch: Partial<Quote>) =>
    update((prev) => ({ ...prev, quotes: prev.quotes.map((q) => (q.id === id ? { ...q, ...patch } : q)) }));

  const removeQuote = (id: string) => {
    update((prev) => ({ ...prev, quotes: prev.quotes.filter((q) => q.id !== id) }));
    notify("Motto usunięte", "info");
  };

  const addFact = () => {
    if (!fTitle.trim() || !fText.trim()) return;
    const item: Fact = { id: uid("f"), title: fTitle.trim(), text: fText.trim() };
    update((prev) => ({ ...prev, facts: [...prev.facts, item] }));
    setFTitle("");
    setFText("");
    notify("Ciekawostka dodana");
  };

  const patchFact = (id: string, patch: Partial<Fact>) =>
    update((prev) => ({ ...prev, facts: prev.facts.map((f) => (f.id === id ? { ...f, ...patch } : f)) }));

  const removeFact = (id: string) => {
    update((prev) => ({ ...prev, facts: prev.facts.filter((f) => f.id !== id) }));
    notify("Ciekawostka usunięta", "info");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Block
        title="Motta dnia"
        description={`Każdego dnia wyświetlane jest inne motto z listy. W puli jest ${data.quotes.length}.`}
      >
        <AddBox>
          <Textarea rows={2} placeholder="Treść motta" value={qText} onChange={(e) => setQText(e.target.value)} />
          <Input placeholder="Autor (opcjonalnie)" value={qAuthor} onChange={(e) => setQAuthor(e.target.value)} />
          <Button variant="soft" className="w-full" onClick={addQuote}>
            <Plus size={16} />
            Dodaj motto
          </Button>
        </AddBox>
        <ul className="space-y-3">
          {data.quotes.map((q) => (
            <Row key={q.id}>
              <Textarea rows={2} value={q.text} onChange={(e) => patchQuote(q.id, { text: e.target.value })} />
              <div className="flex items-center gap-2">
                <Input
                  value={q.author}
                  placeholder="Autor"
                  onChange={(e) => patchQuote(q.id, { author: e.target.value })}
                />
                <DeleteBtn label="Usuń motto" onClick={() => removeQuote(q.id)} />
              </div>
            </Row>
          ))}
        </ul>
      </Block>

      <Block
        title="Pozytywne ciekawostki"
        description={`Ciekawostka zmienia się razem z mottem. W puli jest ${data.facts.length}.`}
      >
        <AddBox>
          <Input placeholder="Tytuł ciekawostki" value={fTitle} onChange={(e) => setFTitle(e.target.value)} />
          <Textarea rows={3} placeholder="Treść ciekawostki" value={fText} onChange={(e) => setFText(e.target.value)} />
          <Button variant="soft" className="w-full" onClick={addFact}>
            <Plus size={16} />
            Dodaj ciekawostkę
          </Button>
        </AddBox>
        <ul className="space-y-3">
          {data.facts.map((f) => (
            <Row key={f.id}>
              <div className="flex items-center gap-2">
                <Input value={f.title} placeholder="Tytuł" onChange={(e) => patchFact(f.id, { title: e.target.value })} />
                <DeleteBtn label="Usuń ciekawostkę" onClick={() => removeFact(f.id)} />
              </div>
              <Textarea rows={3} value={f.text} onChange={(e) => patchFact(f.id, { text: e.target.value })} />
            </Row>
          ))}
        </ul>
      </Block>
    </div>
  );
}

export function CountersEditor() {
  const { data, update, notify } = useApp();

  const patchMain = (id: string, patch: Partial<Countdown>) =>
    update((prev) => ({
      ...prev,
      mainCountdowns: prev.mainCountdowns.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));

  const removeCustom = (id: string) => {
    update((prev) => ({ ...prev, customCountdowns: prev.customCountdowns.filter((c) => c.id !== id) }));
    notify("Odliczanie usunięte", "info");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {data.mainCountdowns.map((c) => (
        <Block key={c.id} title={c.name || "Licznik główny"} description="Zmiany od razu odświeżają licznik na ekranie startowym.">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <Label>Nazwa</Label>
              <Input value={c.name} onChange={(e) => patchMain(c.id, { name: e.target.value })} />
            </label>
            <label className="block">
              <Label>Data</Label>
              <Input
                type="date"
                value={c.date}
                onChange={(e) => {
                  if (e.target.value) patchMain(c.id, { date: e.target.value });
                }}
              />
            </label>
          </div>
        </Block>
      ))}

      <Block
        title="Własne odliczania uczniów"
        description="Odliczenia dodane przez uczniów na ekranie startowym. Możesz je usunąć."
      >
        {data.customCountdowns.length === 0 ? (
          <p className="text-sm text-muted">Brak własnych odliczań.</p>
        ) : (
          <ul className="space-y-3">
            {data.customCountdowns.map((c) => (
              <Row key={c.id}>
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{c.name}</p>
                    <p className="text-xs text-muted">{formatDate(c.date)}</p>
                  </div>
                  <DeleteBtn label="Usuń odliczanie" onClick={() => removeCustom(c.id)} />
                </div>
              </Row>
            ))}
          </ul>
        )}
      </Block>
    </div>
  );
}

export function ScheduleEditor() {
  const { data, update, notify } = useApp();
  const sorted = [...data.schedule].sort((a, b) => a.day - b.day || a.start.localeCompare(b.start));

  const patch = (id: string, p: Partial<ScheduleEntry>) =>
    update((prev) => ({
      ...prev,
      schedule: prev.schedule.map((e) => (e.id === id ? { ...e, ...p } : e)),
    }));

  const add = () => {
    const item: ScheduleEntry = {
      id: uid("s"),
      day: 0,
      start: "09:40",
      end: "10:00",
      label: "Przerwa",
      name: "Imię i nazwisko",
      className: "1a",
      place: "Miejsce dyżuru",
    };
    update((prev) => ({ ...prev, schedule: [...prev.schedule, item] }));
    notify("Dodano nowy dyżur");
  };

  const remove = (id: string) => {
    update((prev) => ({ ...prev, schedule: prev.schedule.filter((e) => e.id !== id) }));
    notify("Dyżur usunięty", "info");
  };

  return (
    <Block
      title="Grafik dyżurów"
      description="Dodawaj osoby, zmieniaj godziny, dni i miejsca. Zmiany widać od razu w zakładce Grafik."
    >
      <Button variant="soft" className="w-full" onClick={add}>
        <Plus size={16} />
        Dodaj dyżur
      </Button>
      <ul className="space-y-3">
        {sorted.map((e) => (
          <Row key={e.id}>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <label className="block">
                <Label>Dzień</Label>
                <select className={selectClass} value={e.day} onChange={(ev) => patch(e.id, { day: Number(ev.target.value) })}>
                  {WEEKDAYS_FULL.slice(0, 5).map((d, i) => (
                    <option key={d} value={i}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <Label>Od</Label>
                <Input type="time" value={e.start} onChange={(ev) => patch(e.id, { start: ev.target.value })} />
              </label>
              <label className="block">
                <Label>Do</Label>
                <Input type="time" value={e.end} onChange={(ev) => patch(e.id, { end: ev.target.value })} />
              </label>
              <label className="block">
                <Label>Rodzaj</Label>
                <Input value={e.label} onChange={(ev) => patch(e.id, { label: ev.target.value })} />
              </label>
              <label className="block">
                <Label>Imię i nazwisko</Label>
                <Input value={e.name} onChange={(ev) => patch(e.id, { name: ev.target.value })} />
              </label>
              <label className="block">
                <Label>Klasa</Label>
                <Input value={e.className} onChange={(ev) => patch(e.id, { className: ev.target.value })} />
              </label>
              <label className="block sm:col-span-2 xl:col-span-2">
                <Label>Miejsce dyżuru</Label>
                <Input value={e.place} onChange={(ev) => patch(e.id, { place: ev.target.value })} />
              </label>
            </div>
            <div className="flex justify-end">
              <Button variant="danger" className="px-4 py-2.5" onClick={() => remove(e.id)}>
                <Trash2 size={15} />
                Usuń dyżur
              </Button>
            </div>
          </Row>
        ))}
      </ul>
    </Block>
  );
}

export function QuizEditor() {
  const { data, update, notify } = useApp();
  const maxScore =
    data.quizQuestions.reduce((sum, q) => sum + Math.max(q.options.length - 1, 0), 0) + BODY_MAP_MAX;

  const patchQuestion = (id: string, p: Partial<QuizQuestion>) =>
    update((prev) => ({
      ...prev,
      quizQuestions: prev.quizQuestions.map((q) => (q.id === id ? { ...q, ...p } : q)),
    }));

  const patchOption = (id: string, index: number, value: string) =>
    update((prev) => ({
      ...prev,
      quizQuestions: prev.quizQuestions.map((q) =>
        q.id === id ? { ...q, options: q.options.map((o, i) => (i === index ? value : o)) } : q,
      ),
    }));

  const addQuestion = () => {
    const item: QuizQuestion = {
      id: uid("qq"),
      text: "Nowe pytanie dla ucznia",
      options: ["Wcale", "Trochę", "Często", "Bardzo często"],
    };
    update((prev) => ({ ...prev, quizQuestions: [...prev.quizQuestions, item] }));
    notify("Dodano pytanie");
  };

  const removeQuestion = (id: string) => {
    update((prev) => ({ ...prev, quizQuestions: prev.quizQuestions.filter((q) => q.id !== id) }));
    notify("Pytanie usunięte", "info");
  };

  const patchResult = (id: string, p: Partial<QuizResult>) =>
    update((prev) => ({
      ...prev,
      quizResults: prev.quizResults.map((r) => (r.id === id ? { ...r, ...p } : r)),
    }));

  const addResult = () => {
    const highest = Math.max(0, ...data.quizResults.map((r) => r.minScore));
    const item: QuizResult = {
      id: uid("r"),
      minScore: Math.min(highest + 1, maxScore),
      title: "Nowy wynik",
      description: "Opis wyniku dla ucznia.",
      tips: ["Pierwsza wskazówka."],
      recommendTalk: false,
    };
    update((prev) => ({ ...prev, quizResults: [...prev.quizResults, item] }));
    notify("Dodano wynik");
  };

  const removeResult = (id: string) => {
    update((prev) => ({ ...prev, quizResults: prev.quizResults.filter((r) => r.id !== id) }));
    notify("Wynik usunięty", "info");
  };

  const sortedResults = [...data.quizResults].sort((a, b) => a.minScore - b.minScore);

  return (
    <div className="space-y-5">
      <Block
        title="Pytania testu"
        description={`Każde pytanie ma odpowiedzi o wartości 0, 1, 2 i 3 pkt, w zależności od kolejności. Maksymalny wynik to ${maxScore} pkt.`}
      >
        <ul className="space-y-3">
          {data.quizQuestions.map((q, qi) => (
            <Row key={q.id}>
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <Label>Pytanie {qi + 1}</Label>
                  <Textarea rows={2} value={q.text} onChange={(e) => patchQuestion(q.id, { text: e.target.value })} />
                </div>
                <DeleteBtn label="Usuń pytanie" onClick={() => removeQuestion(q.id)} />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((option, i) => (
                  <label key={i} className="block">
                    <Label>Odpowiedź, {i} pkt</Label>
                    <Input value={option} onChange={(e) => patchOption(q.id, i, e.target.value)} />
                  </label>
                ))}
              </div>
            </Row>
          ))}
        </ul>
        <Button variant="soft" className="w-full" onClick={addQuestion}>
          <Plus size={16} />
          Dodaj pytanie
        </Button>
      </Block>

      <Block
        title="Progi i treść wyników"
        description="Wynik to ten rekord, którego próg jest najwyższy, a mimo to nie większy niż uzyskane punkty."
      >
        <ul className="space-y-3">
          {sortedResults.map((r) => (
            <Row key={r.id}>
              <div className="grid gap-3 sm:grid-cols-[1fr_130px]">
                <label className="block">
                  <Label>Tytuł wyniku</Label>
                  <Input value={r.title} onChange={(e) => patchResult(r.id, { title: e.target.value })} />
                </label>
                <label className="block">
                  <Label>Próg (pkt)</Label>
                  <Input
                    type="number"
                    min={0}
                    max={maxScore}
                    value={r.minScore}
                    onChange={(e) => patchResult(r.id, { minScore: Math.max(0, Number(e.target.value) || 0) })}
                  />
                </label>
              </div>
              <label className="block">
                <Label>Opis</Label>
                <Textarea rows={3} value={r.description} onChange={(e) => patchResult(r.id, { description: e.target.value })} />
              </label>
              <label className="block">
                <Label>Wskazówki (jedna w wierszu)</Label>
                <Textarea
                  rows={4}
                  value={r.tips.join("\n")}
                  onChange={(e) => patchResult(r.id, { tips: e.target.value.split("\n") })}
                />
              </label>
              <div className="flex items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={r.recommendTalk}
                    onChange={(e) => patchResult(r.id, { recommendTalk: e.target.checked })}
                    className="h-4 w-4 accent-[var(--primary)]"
                  />
                  Pokaż zachętę do rozmowy
                </label>
                <DeleteBtn label="Usuń wynik" onClick={() => removeResult(r.id)} />
              </div>
            </Row>
          ))}
        </ul>
        <Button variant="soft" className="w-full" onClick={addResult}>
          <Plus size={16} />
          Dodaj wynik
        </Button>
      </Block>
    </div>
  );
}

export function JournalShopEditor() {
  const { data, update, notify } = useApp();
  const [prompt, setPrompt] = useState("");

  const patchPrompt = (id: string, text: string) =>
    update((prev) => ({
      ...prev,
      journalPrompts: prev.journalPrompts.map((p) => (p.id === id ? { ...p, text } : p)),
    }));

  const addPrompt = () => {
    if (!prompt.trim()) return;
    const item: JournalPrompt = { id: uid("p"), text: prompt.trim() };
    update((prev) => ({ ...prev, journalPrompts: [...prev.journalPrompts, item] }));
    setPrompt("");
    notify("Pytanie dodane");
  };

  const removePrompt = (id: string) => {
    update((prev) => ({ ...prev, journalPrompts: prev.journalPrompts.filter((p) => p.id !== id) }));
    notify("Pytanie usunięte", "info");
  };

  const patchPrice = (id: string, price: number) =>
    update((prev) => ({
      ...prev,
      shopItems: prev.shopItems.map((i) => (i.id === id ? { ...i, price } : i)),
    }));

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Block
        title="Pytania pomocnicze w dzienniku"
        description="Pojawiają się jako podpowiedzi przy pisaniu wpisu."
      >
        <AddBox>
          <Input placeholder="Nowe pytanie" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          <Button variant="soft" className="w-full" onClick={addPrompt}>
            <Plus size={16} />
            Dodaj pytanie
          </Button>
        </AddBox>
        <ul className="space-y-3">
          {data.journalPrompts.map((p) => (
            <Row key={p.id}>
              <div className="flex items-center gap-2">
                <Input value={p.text} onChange={(e) => patchPrompt(p.id, e.target.value)} />
                <DeleteBtn label="Usuń pytanie" onClick={() => removePrompt(p.id)} />
              </div>
            </Row>
          ))}
        </ul>
      </Block>

      <Block title="Ceny w sklepie" description="Ceny zwierzaków i ubranek w punktach. Zmiany działają od razu.">
        <ul className="space-y-3">
          {data.shopItems.map((item) => (
            <Row key={item.id}>
              <div className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-muted">{item.kind === "pet" ? "Towarzysz" : "Ubranko"}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={0}
                    aria-label={`Cena: ${item.name}`}
                    value={item.price}
                    onChange={(e) => patchPrice(item.id, Math.max(0, Number(e.target.value) || 0))}
                    className="w-28 py-2.5"
                  />
                  <span className="text-sm font-medium text-muted">pkt</span>
                </div>
              </div>
            </Row>
          ))}
        </ul>
      </Block>
    </div>
  );
}

export function SettingsEditor() {
  const { update, notify, resetFactory } = useApp();
  const [pinDraft, setPinDraft] = useState("");
  const [pinRepeat, setPinRepeat] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const onlyDigits = (value: string) => value.replace(/\D/g, "").slice(0, 4);

  const savePin = () => {
    if (!/^\d{4}$/.test(pinDraft)) {
      setPinError("Kod PIN musi mieć dokładnie 4 cyfry.");
      return;
    }
    if (pinDraft !== pinRepeat) {
      setPinError("Wpisane kody nie są takie same.");
      return;
    }
    update((prev) => ({ ...prev, adminPin: pinDraft }));
    setPinDraft("");
    setPinRepeat("");
    setPinError(null);
    notify("Kod PIN został zmieniony");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Block
        title="Kod PIN administratora"
        description="Domyślny kod to 1234. Nowy kod musi mieć cztery cyfry i zostanie zapisany w tej przeglądarce."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            savePin();
          }}
          className="space-y-3"
        >
          <label className="block">
            <Label>Nowy kod PIN</Label>
            <Input
              inputMode="numeric"
              autoComplete="off"
              type="password"
              value={pinDraft}
              onChange={(e) => {
                setPinDraft(onlyDigits(e.target.value));
                setPinError(null);
              }}
              maxLength={4}
              placeholder="••••"
              aria-label="Nowy kod PIN"
              className="max-w-48 text-center text-xl tracking-[0.5em]"
            />
          </label>
          <label className="block">
            <Label>Powtórz nowy kod PIN</Label>
            <Input
              inputMode="numeric"
              autoComplete="off"
              type="password"
              value={pinRepeat}
              onChange={(e) => {
                setPinRepeat(onlyDigits(e.target.value));
                setPinError(null);
              }}
              maxLength={4}
              placeholder="••••"
              aria-label="Powtórz nowy kod PIN"
              className="max-w-48 text-center text-xl tracking-[0.5em]"
            />
          </label>
          {pinError && (
            <p role="alert" className="text-sm font-semibold text-danger">
              {pinError}
            </p>
          )}
          <Button type="submit" variant="soft" disabled={pinDraft.length !== 4 || pinRepeat.length !== 4}>
            Zmień kod PIN
          </Button>
        </form>
      </Block>

      <Block
        title="Ustawienia fabryczne"
        description="Przywraca treści, harmonogram, postępy w dzienniku i zwierzaka do wartości domyślnych."
      >
        {!confirmReset ? (
          <Button variant="danger" className="w-full" onClick={() => setConfirmReset(true)}>
            <RotateCcw size={16} />
            Przywróć ustawienia fabryczne
          </Button>
        ) : (
          <div className="space-y-3 rounded-2xl bg-danger-soft p-4">
            <p className="text-sm font-semibold text-danger">Na pewno? Tej operacji nie można cofnąć.</p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="danger"
                onClick={() => {
                  notify("Przywrócono ustawienia fabryczne", "info");
                  resetFactory();
                }}
              >
                Tak, przywróć
              </Button>
              <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                Anuluj
              </Button>
            </div>
          </div>
        )}
      </Block>

      <Card className="flex items-start gap-3 bg-accent-soft/40 lg:col-span-2">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-surface-solid text-primary">
          <Info size={18} />
        </span>
        <p className="text-sm leading-relaxed text-muted">
          Wszystkie dane zapisują się w pamięci tej przeglądarki (localStorage). Po wyczyszczeniu danych
          przeglądarki aplikacja wróci do ustawień domyślnych.
        </p>
      </Card>
    </div>
  );
}
