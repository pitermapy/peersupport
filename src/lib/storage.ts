import type {
  AppData,
  Countdown,
  Fact,
  JournalEntry,
  JournalPrompt,
  Quote,
  QuizQuestion,
  QuizResult,
  ScheduleEntry,
  ShopItem,
  ThemeId,
} from "./types";
import { createDefaultData } from "./defaults";

export const STORAGE_KEY = "peer-support-app:v1";

const THEMES: ThemeId[] = ["sage", "sand", "blue", "navy"];

function asArray<T>(value: unknown, fallback: T[]): T[] {
  return Array.isArray(value) ? (value as T[]) : fallback;
}

/** Wczytuje dane z localStorage. Działa wyłącznie po stronie przeglądarki. */
export function loadData(): AppData {
  const defaults = createDefaultData();
  if (typeof window === "undefined") return defaults;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const parsed = (JSON.parse(raw) ?? {}) as Partial<AppData>;

    return {
      ...defaults,
      ...parsed,
      theme: THEMES.includes(parsed.theme as ThemeId) ? (parsed.theme as ThemeId) : defaults.theme,
      adminPin: typeof parsed.adminPin === "string" ? parsed.adminPin : defaults.adminPin,
      quotes: asArray<Quote>(parsed.quotes, defaults.quotes),
      facts: asArray<Fact>(parsed.facts, defaults.facts),
      mainCountdowns: asArray<Countdown>(parsed.mainCountdowns, defaults.mainCountdowns),
      customCountdowns: asArray<Countdown>(parsed.customCountdowns, defaults.customCountdowns),
      schedule: asArray<ScheduleEntry>(parsed.schedule, defaults.schedule),
      quizQuestions: asArray<QuizQuestion>(parsed.quizQuestions, defaults.quizQuestions),
      quizResults: asArray<QuizResult>(parsed.quizResults, defaults.quizResults),
      journalPrompts: asArray<JournalPrompt>(parsed.journalPrompts, defaults.journalPrompts),
      shopItems: asArray<ShopItem>(parsed.shopItems, defaults.shopItems),
      journal: asArray<JournalEntry>(parsed.journal, defaults.journal),
      ownedItemIds: asArray<string>(parsed.ownedItemIds, defaults.ownedItemIds),
      points: typeof parsed.points === "number" ? parsed.points : defaults.points,
      activePetId: typeof parsed.activePetId === "string" ? parsed.activePetId : defaults.activePetId,
      equipped: { ...defaults.equipped, ...(parsed.equipped ?? {}) },
      reminder: { ...defaults.reminder, ...(parsed.reminder ?? {}) },
      lastQuiz: parsed.lastQuiz ?? null,
    };
  } catch {
    return defaults;
  }
}

export function saveData(data: AppData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Pamięć przeglądarki może być pełna lub zablokowana; aplikacja działa dalej.
  }
}

export function clearData(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignorujemy błędy dostępu do localStorage.
  }
}
