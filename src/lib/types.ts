export type ThemeId = "sage" | "sand" | "blue" | "navy";
export type TabId = "home" | "quiz" | "journal" | "pet" | "schedule";
export type MoodId = "great" | "good" | "neutral" | "low" | "tense";
export type AccessorySlot = "head" | "face" | "neck" | "body";
export type BodyZoneId = "head" | "shoulders" | "chest" | "stomach" | "hands";
export type PetSpecies = "cat" | "fox" | "owl" | "bear";

export interface Quote {
  id: string;
  text: string;
  author: string;
}

export interface Fact {
  id: string;
  title: string;
  text: string;
}

export interface Countdown {
  id: string;
  name: string;
  /** Format YYYY-MM-DD */
  date: string;
}

export interface ScheduleEntry {
  id: string;
  /** 0 = poniedziałek ... 4 = piątek */
  day: number;
  start: string;
  end: string;
  label: string;
  name: string;
  className: string;
  place: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  /** Indeks odpowiedzi jest jednocześnie liczbą punktów (0, 1, 2, 3...) */
  options: string[];
}

export interface QuizResult {
  id: string;
  minScore: number;
  title: string;
  description: string;
  tips: string[];
  recommendTalk: boolean;
}

export interface JournalPrompt {
  id: string;
  text: string;
}

export interface ShopItem {
  id: string;
  kind: "pet" | "accessory";
  name: string;
  description: string;
  price: number;
  slot?: AccessorySlot;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: MoodId;
  prompt: string;
  text: string;
  createdAt: number;
}

export interface QuizRecord {
  date: string;
  score: number;
  resultId: string;
}

export interface ReminderSettings {
  enabled: boolean;
  time: string;
  lastNotifiedDate: string | null;
}

export type Equipped = Record<AccessorySlot, string | null>;

export interface AppData {
  version: number;
  adminPin: string;
  theme: ThemeId;
  quotes: Quote[];
  facts: Fact[];
  mainCountdowns: Countdown[];
  customCountdowns: Countdown[];
  schedule: ScheduleEntry[];
  quizQuestions: QuizQuestion[];
  quizResults: QuizResult[];
  journalPrompts: JournalPrompt[];
  shopItems: ShopItem[];
  journal: JournalEntry[];
  points: number;
  ownedItemIds: string[];
  activePetId: string;
  equipped: Equipped;
  reminder: ReminderSettings;
  lastQuiz: QuizRecord | null;
}
