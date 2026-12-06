import type {
  AppData,
  BodyZoneId,
  Fact,
  JournalEntry,
  JournalPrompt,
  Quote,
  QuizQuestion,
  QuizResult,
  ScheduleEntry,
  ShopItem,
} from "./types";
import { addDays, isoDate } from "./utils";

export const STORAGE_VERSION = 1;

export const BODY_MAP_MAX = 3;

export const BODY_ZONES: { id: BodyZoneId; label: string; hint: string }[] = [
  { id: "head", label: "Głowa i skronie", hint: "Ucisk, ból głowy, szum w uszach" },
  { id: "shoulders", label: "Barki i kark", hint: "Sztywność, napięte mięśnie szyi" },
  { id: "chest", label: "Klatka piersiowa", hint: "Ucisk lub szybszy oddech" },
  { id: "stomach", label: "Żołądek i brzuch", hint: "Ścisk, nudności, ciężar" },
  { id: "hands", label: "Dłonie", hint: "Drżenie, spocone lub zimne ręce" },
];

export const CRISIS_CONTACTS = [
  { label: "Telefon Zaufania dla Dzieci i Młodzieży", number: "116 111" },
  { label: "Numer alarmowy", number: "112" },
];

export const PET_NAMES: Record<string, string> = {
  cat: "Kot",
  fox: "Lis",
  owl: "Sowa",
  bear: "Miś",
};

const DEFAULT_QUOTES: Quote[] = [
  {
    id: "q1",
    text: "Życie jest jak jazda na rowerze. Aby zachować równowagę, musisz trzymać się w ruchu.",
    author: "Albert Einstein",
  },
  {
    id: "q2",
    text: "Nie to, że mamy mało czasu, ale że tracimy go wiele.",
    author: "Seneka",
  },
  {
    id: "q3",
    text: "Masz władzę nad swoim umysłem, nie nad zdarzeniami zewnętrznymi. Zrozum to, a znajdziesz siłę.",
    author: "Marek Aureliusz",
  },
  {
    id: "q4",
    text: "Nie wszystko, co można policzyć, się liczy, i nie wszystko, co się liczy, można policzyć.",
    author: "Albert Einstein (przypisywane)",
  },
  {
    id: "q5",
    text: "Ludzie zapomną, co dla nich zrobiłeś, ale nigdy nie zapomną, jak się przy tobie czuli.",
    author: "Maya Angelou (przypisywane)",
  },
  {
    id: "q6",
    text: "Nie rzeczy same nas niepokoją, lecz nasze sądy o nich.",
    author: "Epiktet",
  },
  {
    id: "q7",
    text: "Podróż o długości tysiąca mil zaczyna się od jednego kroku.",
    author: "Lao Tzu (przypisywane)",
  },
  {
    id: "q8",
    text: "Bądź dla siebie tak życzliwy, jak byłbyś dla przyjaciela, który przeżywa trudny czas.",
    author: "Anonim",
  },
];

const DEFAULT_FACTS: Fact[] = [
  {
    id: "f1",
    title: "Oddech, który uspokaja",
    text: "Wolny wydech, dłuższy niż wdech, sprzyja aktywacji układu przywspółczulnego, czyli części systemu nerwowego odpowiedzialnej za wyciszenie.",
  },
  {
    id: "f2",
    title: "Pisanie o emocjach",
    text: "Badania prowadzone przez Jamesa Pennebakera pokazały, że krótkie pisanie o trudnych przeżyciach przez kilka minut może poprawić samopoczucie.",
  },
  {
    id: "f3",
    title: "Kilka minut w zieleni",
    text: "Badania sugerują, że krótki spacer wśród drzew lub roślin może obniżać poziom subiektywnego stresu i poprawiać nastrój.",
  },
  {
    id: "f4",
    title: "Siła wdzięczności",
    text: "Zapisywanie kilku rzeczy, za które jesteśmy wdzięczni, regularnie przez kilka tygodni może zwiększać poczucie zadowolenia z życia.",
  },
  {
    id: "f5",
    title: "Sen a emocje",
    text: "Po nieprzespanej nocy mózg silniej reaguje na negatywne bodźce. Regularny rytm snu to jeden z najprostszych sposobów na lepszy nastrój.",
  },
  {
    id: "f6",
    title: "Poczucie bycia zrozumianym",
    text: "Rozmowa z kimś, kto naprawdę słucha, zmniejsza napięcie. Dlatego wsparcie rówieśnicze ma tak duże znaczenie w trudnym czasie.",
  },
  {
    id: "f7",
    title: "Dziesięć minut ruchu",
    text: "Krótka, nawet dziesięciominutowa aktywność fizyczna może poprawić nastrój i pomóc odzyskać jasność myślenia na kilka godzin.",
  },
  {
    id: "f8",
    title: "Nazwij to, by to oswoić",
    text: "Nazwanie emocji własnymi słowami, na przykład „jestem zmęczony”, zamiast ogólnego „jest źle”, pomaga mózgowi lepiej ją uregulować.",
  },
];

const DEFAULT_SCHEDULE: ScheduleEntry[] = [
  { id: "s1", day: 0, start: "09:40", end: "10:00", label: "Przerwa długa", name: "Zofia Kowalska", className: "3b", place: "Strefa ciszy, biblioteka" },
  { id: "s2", day: 0, start: "11:40", end: "11:50", label: "Przerwa", name: "Jan Nowak", className: "2a", place: "Korytarz przy sali 14" },
  { id: "s3", day: 0, start: "13:30", end: "13:50", label: "Przerwa obiadowa", name: "Maja Wiśniewska", className: "1c", place: "Pokój wolontariatu, sala 9" },
  { id: "s4", day: 1, start: "09:40", end: "10:00", label: "Przerwa długa", name: "Kacper Zieliński", className: "4a", place: "Świetlica" },
  { id: "s5", day: 1, start: "11:40", end: "11:50", label: "Przerwa", name: "Amelia Wójcik", className: "3d", place: "Strefa ciszy, biblioteka" },
  { id: "s6", day: 2, start: "09:40", end: "10:00", label: "Przerwa długa", name: "Filip Lewandowski", className: "2c", place: "Sala 22, informatyka" },
  { id: "s7", day: 2, start: "13:30", end: "13:50", label: "Przerwa obiadowa", name: "Julia Dąbrowska", className: "3b", place: "Pokój wolontariatu, sala 9" },
  { id: "s8", day: 3, start: "09:40", end: "10:00", label: "Przerwa długa", name: "Hanna Kaczmarek", className: "4a", place: "Świetlica" },
  { id: "s9", day: 3, start: "11:40", end: "11:50", label: "Przerwa", name: "Oskar Szymański", className: "1c", place: "Korytarz przy sali 14" },
  { id: "s10", day: 4, start: "09:40", end: "10:00", label: "Przerwa długa", name: "Antoni Mazur", className: "2a", place: "Strefa ciszy, biblioteka" },
  { id: "s11", day: 4, start: "13:30", end: "13:50", label: "Przerwa obiadowa", name: "Zofia Kowalska", className: "3b", place: "Sala 14" },
];

const DEFAULT_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "qq1",
    text: "Jak często w ostatnim tygodniu czułeś(-aś) się zmęczony(-a), nawet po odpoczynku?",
    options: ["Prawie wcale", "Czasami", "Często", "Prawie codziennie"],
  },
  {
    id: "qq2",
    text: "Czy trudno Ci się skupić na lekcjach lub podczas nauki?",
    options: [
      "Nie, idzie mi dobrze",
      "Zdarza się od czasu do czasu",
      "Często myśli mi uciekają",
      "Prawie nie mogę się skupić",
    ],
  },
  {
    id: "qq3",
    text: "Jak wyglądają Twoje noce?",
    options: [
      "Śpię spokojnie",
      "Czasem budzę się w nocy",
      "Często trudno mi zasnąć",
      "Prawie w ogóle nie śpię dobrze",
    ],
  },
  {
    id: "qq4",
    text: "Czy w ostatnich tygodniach unikasz kontaktu z rówieśnikami?",
    options: [
      "Nie, spotykam się chętnie",
      "Czasem wolę być sam(a)",
      "Coraz częściej odsuwam się od innych",
      "Prawie wcale nie wychodzę do ludzi",
    ],
  },
  {
    id: "qq5",
    text: "Jak często martwisz się sprawami, na które nie masz wpływu?",
    options: ["Rzadko", "Od czasu do czasu", "Dość często", "Prawie cały czas"],
  },
  {
    id: "qq6",
    text: "Czy masz kogoś, komu możesz otwarcie powiedzieć, co czujesz?",
    options: [
      "Tak, mam takie osoby",
      "Mam, ale nie zawsze się otwieram",
      "Raczej nie",
      "Zupełnie nie mam z kim porozmawiać",
    ],
  },
];

const DEFAULT_QUIZ_RESULTS: QuizResult[] = [
  {
    id: "r-low",
    minScore: 0,
    title: "Jesteś w niezłej formie",
    description:
      "Twoje odpowiedzi wskazują na względną równowagę. Dobrze, że dbasz o siebie. Warto wracać do takich pytań co jakiś czas, zwłaszcza w okresie sprawdzianów.",
    tips: [
      "Zapisuj krótką notatkę w dzienniku kilka razy w tygodniu.",
      "Zrób przerwę od ekranu przynajmniej na godzinę przed snem.",
      "Dbaj o regularne posiłki i ruch na świeżym powietrzu.",
    ],
    recommendTalk: false,
  },
  {
    id: "r-mid",
    minScore: 7,
    title: "Masz za sobą trudniejszy czas",
    description:
      "Widać kilka sygnałów napięcia. To naturalne w okresie nauki i presji. Nie musisz radzić sobie z tym sam(a). Rozmowa z kimś z zespołu Peer Support może przynieść ulgę.",
    tips: [
      "Wypróbuj ćwiczenie oddechowe 4-4-4-4 z ekranu startowego.",
      "Wypisz jedną rzecz, na którą masz wpływ, i jeden mały krok na dziś.",
      "Porozmawiaj z zaufaną osobą, nawet krótko.",
    ],
    recommendTalk: true,
  },
  {
    id: "r-high",
    minScore: 13,
    title: "Warto porozmawiać z kimś już teraz",
    description:
      "Twoje odpowiedzi pokazują, że obciążenie jest duże i może wpływać na sen, skupienie i relacje. Zachęcamy do rozmowy z dyżurującym Peer Support. To bezpieczna przestrzeń, bez oceniania.",
    tips: [
      "Wybierz dogodny termin z harmonogramu dyżurów.",
      "Jeśli czujesz, że sytuacja Cię przerasta, powiedz o tym dorosłej osobie, której ufasz.",
      "W pilnej sytuacji skontaktuj się z numerami podanymi poniżej.",
    ],
    recommendTalk: true,
  },
];

const DEFAULT_PROMPTS: JournalPrompt[] = [
  { id: "p1", text: "Jak się dzisiaj czujesz?" },
  { id: "p2", text: "Co wywołało u Ciebie dziś najwięcej emocji?" },
  { id: "p3", text: "Za co możesz sobie dzisiaj podziękować?" },
  { id: "p4", text: "Co dobrego wydarzyło się dziś, nawet bardzo małego?" },
  { id: "p5", text: "Czego potrzebujesz jutro, żeby poczuć się trochę lepiej?" },
];

const DEFAULT_SHOP: ShopItem[] = [
  { id: "cat", kind: "pet", name: "Kot", description: "Spokojny i ciepły towarzysz. Dostępny za darmo.", price: 0 },
  { id: "fox", kind: "pet", name: "Lis", description: "Ciekawski i sprytny, lubi wieczorne spacery.", price: 120 },
  { id: "owl", kind: "pet", name: "Sowa", description: "Mądra nocna towarzyszka, zawsze chętnie słucha.", price: 180 },
  { id: "bear", kind: "pet", name: "Miś", description: "Mięciutki i opiekuńczy, przytulny jak koc.", price: 150 },
  { id: "beanie", kind: "accessory", slot: "head", name: "Czapka", description: "Ciepła czapka na chłodne dni.", price: 90 },
  { id: "crown", kind: "accessory", slot: "head", name: "Korona", description: "Dla wyjątkowych dni.", price: 150 },
  { id: "bow", kind: "accessory", slot: "head", name: "Kokardka", description: "Lekka i radosna.", price: 60 },
  { id: "glasses", kind: "accessory", slot: "face", name: "Okulary", description: "Dla bystrego spojrzenia.", price: 60 },
  { id: "scarf", kind: "accessory", slot: "neck", name: "Szalik", description: "Miękki i ciepły, idealny jesienią.", price: 80 },
  { id: "hoodie", kind: "accessory", slot: "body", name: "Bluza", description: "Ulubiona bluza na co dzień.", price: 110 },
];

export function createDefaultData(now: Date = new Date()): AppData {
  const ago = (n: number): Date => addDays(now, -n);

  const seedJournal: JournalEntry[] = [
    {
      id: "seed-1",
      date: isoDate(ago(1)),
      mood: "good",
      prompt: "Co wywołało u Ciebie dziś najwięcej emocji?",
      text: "Udało mi się skończyć projekt z biologii. Czułem ulgę, ale i zmęczenie. Po obiedzie wyszedłem na krótki spacer i to naprawdę pomogło.",
      createdAt: ago(1).getTime(),
    },
    {
      id: "seed-2",
      date: isoDate(ago(2)),
      mood: "neutral",
      prompt: "Jak się dzisiaj czujesz?",
      text: "Spokojny dzień, dużo myślałam o zbliżającym się sprawdzianie. Zauważyłam, że gdy zrobię listę zadań, mniej się denerwuję.",
      createdAt: ago(2).getTime(),
    },
    {
      id: "seed-3",
      date: isoDate(ago(3)),
      mood: "great",
      prompt: "Za co możesz sobie dzisiaj podziękować?",
      text: "Spotkanie z dawną klasą było bardzo miłe. Dobrze było poczuć, że ktoś pamięta o mnie.",
      createdAt: ago(3).getTime(),
    },
  ];

  return {
    version: STORAGE_VERSION,
    adminPin: "1234",
    theme: "sage",
    quotes: DEFAULT_QUOTES,
    facts: DEFAULT_FACTS,
    mainCountdowns: [
      { id: "olx", name: "Nakarm psa z OLX", date: "2026-12-18" },
      { id: "vacation", name: "Wakacje", date: "2027-06-25" },
    ],
    customCountdowns: [
      { id: "cd-exam", name: "Sprawdzian z matematyki", date: isoDate(addDays(now, 9)) },
      { id: "cd-trip", name: "Wyjazd klasowy", date: isoDate(addDays(now, 34)) },
    ],
    schedule: DEFAULT_SCHEDULE,
    quizQuestions: DEFAULT_QUIZ_QUESTIONS,
    quizResults: DEFAULT_QUIZ_RESULTS,
    journalPrompts: DEFAULT_PROMPTS,
    shopItems: DEFAULT_SHOP,
    journal: seedJournal,
    points: 85,
    ownedItemIds: ["cat"],
    activePetId: "cat",
    equipped: { head: null, face: null, neck: null, body: null },
    reminder: { enabled: true, time: "12:00", lastNotifiedDate: isoDate(now) },
    lastQuiz: null,
  };
}
