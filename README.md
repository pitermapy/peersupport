# Peer Support

Mobilna aplikacja webowa dla szkolnego projektu Peer Support. Zbudowana w Next.js (App Router), Tailwind CSS v4 i Lucide React. Wszystkie dane użytkownika są zapisywane w `localStorage` przeglądarki, więc aplikacja działa bez bazy danych — nie trzeba instalować PostgreSQL, ustawiać `DATABASE_URL` ani uruchamiać migracji.

## Funkcje

- **Start**: motto dnia, ciekawostka psychologiczna, odliczania (akcja z OLX, wakacje, własne odliczania), interaktywny oddech pudełkowy 4-4-4-4 z przypomnieniem o przerwie.
- **Test**: wieloetapowa autodiagnoza z paskiem postępu i interaktywną mapą ciała w SVG, wynik z empatycznym podsumowaniem i wskazówkami oraz przycisk do harmonogramu Peer Support.
- **Dziennik**: wpisy z wyborem nastroju, pytania pomocnicze, passa dni z rzędu i punkty.
- **Zwierzak**: towarzysze (kot, lis, sowa, miś) w SVG, szafa i sklep z ubrankami nakładanymi na grafikę.
- **Grafik**: dyżury Peer Support z filtrowaniem po dniach tygodnia, godzinami, klasą i miejscem.
- **Motywy**: Spokojna Szałwia (domyślny), Ciepły Piasek, Minimalistyczny Błękit, Głęboki Granat (tryb ciemny).
- **Panel administratora**: ukryty za ikoną kłódki w nagłówku. Chroniony kodem PIN — domyślnie `1234`, można go zmienić w sekcji Ustawienia (nowy kod trzeba powtórzyć). Pozwala edytować motta, ciekawostki, liczniki, harmonogram, pytania i progi quizu, pytania w dzienniku, ceny w sklepie oraz przywrócić ustawienia fabryczne.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Aplikacja działa pod adresem `http://localhost:3000`. Nie są wymagane żadne zmienne środowiskowe ani baza danych.

## Build

```bash
npm run build
npm run start
```

## Wdrożenie na Vercel

1. Wrzuć repozytorium na GitHuba.
2. W Vercel wybierz **Add New Project**, a następnie zaimportuj repozytorium.
3. Framework zostanie wykryty automatycznie jako Next.js. Nie są wymagane żadne zmienne środowiskowe dla części klienckiej.
4. Kliknij **Deploy**.

## Struktura

```
src/
  app/            layout, strona główna, globalne style i motywy (CSS variables)
  components/
    app/          kontekst stanu, powłoka, nagłówek, dolna nawigacja
    home/         ekran główny, odliczania, ćwiczenie oddechowe
    quiz/         autodiagnoza i mapa ciała (SVG)
    journal/      dziennik emocji, passa i punkty
    pet/          zwierzak SVG, szafa i sklep
    schedule/     grafik dyżurów
    admin/        panel administratora i edytory treści
    ui/           wspólne elementy interfejsu
  lib/            typy, dane startowe, narzędzia dat, zapis w localStorage
```

Dane są zapisywane pod kluczem `peer-support-app:v1` w `localStorage`. Przycisk „Przywróć ustawienia fabryczne” w panelu administratora usuwa ten wpis i przywraca dane startowe.

## Zasady projektowe

- Brak emotek. Wszystkie ikony pochodzą z biblioteki `lucide-react`.
- Mobile-first: dolny pasek nawigacji z efektem `backdrop-blur-md`, a na desktopie układ kafelkowy (Bento Grid).
- Teksty mają charakter wspierający i nie stanowią diagnozy medycznej.
