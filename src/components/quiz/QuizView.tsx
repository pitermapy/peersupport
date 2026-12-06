"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Heart,
  Phone,
  RotateCcw,
} from "lucide-react";
import { useApp } from "@/components/app/AppProvider";
import { Button, Card, SectionTitle } from "@/components/ui/primitives";
import { BodyMap } from "./BodyMap";
import { BODY_MAP_MAX, CRISIS_CONTACTS } from "@/lib/defaults";
import { cn, formatDate, isoDate } from "@/lib/utils";
import type { BodyZoneId, QuizResult } from "@/lib/types";

function pickResult(results: QuizResult[], score: number): QuizResult | null {
  const sorted = [...results].sort((a, b) => b.minScore - a.minScore);
  return sorted.find((r) => score >= r.minScore) ?? sorted[sorted.length - 1] ?? null;
}

export function QuizView() {
  const { data, update, setTab } = useApp();
  const questions = data.quizQuestions;
  const lastIndex = questions.length + 2; // 0 wstęp, 1..N pytania, N+1 mapa ciała, N+2 wynik

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [zones, setZones] = useState<BodyZoneId[]>([]);

  const maxScore =
    questions.reduce((sum, q) => sum + Math.max(q.options.length - 1, 0), 0) + BODY_MAP_MAX;
  const questionScore = questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
  const bodyScore = zones.length >= 4 ? 3 : zones.length >= 2 ? 2 : zones.length === 1 ? 1 : 0;
  const totalScore = questionScore + bodyScore;
  const result = pickResult(data.quizResults, totalScore);

  const progress = Math.round((step / lastIndex) * 100);

  const restart = () => {
    setStep(0);
    setAnswers({});
    setZones([]);
  };

  const toggleZone = (id: BodyZoneId) => {
    setZones((list) => (list.includes(id) ? list.filter((z) => z !== id) : [...list, id]));
  };

  const goNext = () => {
    const next = step + 1;
    if (next === lastIndex) {
      const finalResult = pickResult(data.quizResults, totalScore);
      update((prev) => ({
        ...prev,
        lastQuiz: { date: isoDate(new Date()), score: totalScore, resultId: finalResult?.id ?? "" },
      }));
    }
    setStep(next);
  };

  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const currentQuestion = step >= 1 && step <= questions.length ? questions[step - 1] : null;
  const isBodyStep = step === questions.length + 1;
  const isResultStep = step === lastIndex;
  const canContinue = currentQuestion ? answers[currentQuestion.id] !== undefined : true;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <SectionTitle
        icon={ClipboardCheck}
        eyebrow="Autodiagnoza"
        title="Czy warto porozmawiać z Peer Support?"
        description="Krótki test, który pomoże zauważyć, jak się czujesz. Nie jest diagnozą."
      />

      {step > 0 && !isResultStep && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>Postęp testu</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-linear-to-r from-primary to-accent transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      <div key={step} className="animate-fade-up">
        {step === 0 && (
          <Card className="space-y-6">
            <p className="text-[15px] leading-relaxed text-fg/80">
              Odpowiedz szczerze. Nie ma dobrych ani złych wyników. Test zajmie około trzech minut, a na końcu
              dostaniesz krótkie wskazówki i informację, czy warto porozmawiać z kimś z zespołu.
            </p>
            <ul className="grid gap-3 text-sm text-muted sm:grid-cols-3">
              <li className="flex items-center gap-2 rounded-2xl bg-primary-soft/50 px-4 py-3">
                <Check size={16} className="text-primary" /> {questions.length} pytań
              </li>
              <li className="flex items-center gap-2 rounded-2xl bg-primary-soft/50 px-4 py-3">
                <Check size={16} className="text-primary" /> Mapa ciała
              </li>
              <li className="flex items-center gap-2 rounded-2xl bg-primary-soft/50 px-4 py-3">
                <Check size={16} className="text-primary" /> Wynik i wskazówki
              </li>
            </ul>
            {data.lastQuiz && (
              <p className="rounded-2xl border border-line bg-surface-solid/70 px-4 py-3 text-sm text-muted">
                Ostatni test: {formatDate(data.lastQuiz.date)}, wynik {data.lastQuiz.score} z {maxScore} pkt.
              </p>
            )}
            <Button className="w-full sm:w-auto" onClick={goNext} disabled={questions.length === 0}>
              Rozpocznij test
              <ArrowRight size={18} />
            </Button>
          </Card>
        )}

        {currentQuestion && (
          <Card className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-primary">
                Pytanie {step} z {questions.length}
              </p>
              <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                {currentQuestion.text}
              </h3>
            </div>
            <div role="radiogroup" aria-label={currentQuestion.text} className="grid gap-3">
              {currentQuestion.options.map((option, index) => {
                const selected = answers[currentQuestion.id] === index;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setAnswers((a) => ({ ...a, [currentQuestion.id]: index }))}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-[15px] transition-all duration-300 active:scale-[0.98]",
                      selected
                        ? "border-primary bg-primary-soft shadow-[0_12px_24px_-16px_var(--shadow)]"
                        : "border-line bg-surface-solid/70 hover:border-primary/40",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-all duration-300",
                        selected ? "scale-110 border-primary bg-primary text-primary-fg" : "border-muted/40",
                      )}
                    >
                      {selected && <Check size={13} strokeWidth={3} />}
                    </span>
                    <span className="font-medium">{option}</span>
                  </button>
                );
              })}
            </div>
          </Card>
        )}

        {isBodyStep && (
          <Card className="space-y-6">
            <SectionTitle
              title="Gdzie w ciele czujesz napięcie?"
              description="Kliknij na sylwetce miejsca, w których czujesz stres lub napięcie. Możesz wybrać kilka albo żadnego."
            />
            <BodyMap selected={zones} onToggle={toggleZone} />
          </Card>
        )}

        {isResultStep && result && (
          <div className="space-y-5">
            <Card className="space-y-5 bg-linear-to-br from-primary-soft/70 via-surface to-accent-soft/60">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                <CheckCircle2 size={18} />
                Twój wynik: {totalScore} z {maxScore} pkt
              </div>
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{result.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg/80">{result.description}</p>
            </Card>

            <Card className="space-y-4">
              <h4 className="text-lg font-bold tracking-tight">Kilka prostych wskazówek</h4>
              <ul className="space-y-3">
                {result.tips.filter((tip) => tip.trim().length > 0).map((tip, index) => (
                  <li key={`${tip}-${index}`} className="flex items-start gap-3 text-[15px] leading-relaxed text-fg/85">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                      <Check size={14} strokeWidth={2.8} />
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </Card>

            {result.recommendTalk && (
              <Card className="space-y-4 bg-accent-soft/50">
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-surface-solid text-primary">
                    <Heart size={20} strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="font-bold">Nie musisz radzić sobie sam(a)</p>
                    <p className="mt-1 text-sm leading-relaxed text-fg/80">
                      Osoby z zespołu Peer Support dyżurują w szkole. Rozmowa jest poufna i bez oceniania.
                      Wybierz dogodny termin w harmonogramie.
                    </p>
                  </div>
                </div>
                <Button className="w-full sm:w-auto" onClick={() => setTab("schedule")}>
                  Zobacz harmonogram dyżurów
                  <ArrowRight size={18} />
                </Button>
              </Card>
            )}

            <Card className="space-y-3">
              <p className="text-sm font-semibold">Gdy czujesz, że to za dużo</p>
              <p className="text-sm leading-relaxed text-muted">
                Nie czekaj, aż sytuacja się pogorszy. Zadzwoń lub porozmawiaj z dorosłą osobą, której ufasz.
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {CRISIS_CONTACTS.map((contact) => (
                  <li key={contact.number}>
                    <a
                      href={`tel:${contact.number.replace(/\s/g, "")}`}
                      className="flex items-center gap-3 rounded-2xl border border-line bg-surface-solid/70 px-4 py-3 transition hover:border-primary/40"
                    >
                      <Phone size={16} className="shrink-0 text-primary" />
                      <span className="min-w-0">
                        <span className="block text-sm font-bold">{contact.number}</span>
                        <span className="block text-xs text-muted">{contact.label}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Card>

            <p className="text-center text-xs leading-relaxed text-muted">
              Ten wynik to tylko orientacja, a nie diagnoza medyczna lub psychologiczna.
            </p>

            <div className="flex justify-center">
              <Button variant="ghost" onClick={restart}>
                <RotateCcw size={16} />
                Powtórz test
              </Button>
            </div>
          </div>
        )}

        {isBodyStep || currentQuestion ? (
          <div className="mt-5 flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={goBack}>
              <ArrowLeft size={16} />
              Wstecz
            </Button>
            <Button onClick={goNext} disabled={!canContinue}>
              {isBodyStep ? "Zobacz wynik" : "Dalej"}
              <ArrowRight size={18} />
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
