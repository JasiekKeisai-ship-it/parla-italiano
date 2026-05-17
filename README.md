# 🇮🇹 Parla Italiano · 30 dni do Włoch

Mobilna aplikacja do nauki włoskiego w **30 dni**. Każdy dzień to mała przygoda w jednym z włoskich miast (Roma, Amalfi, Firenze, Venezia, Milano), zakończona prawdziwą rozmową, którą prowadzisz z postacią z czatu.

Zbudowana w **React Native + Expo + TypeScript** w stylu wakacyjnym (terakota, ochra, kremowa kawa).

## ✨ Co dostajesz

- **30-dniowa ścieżka** — Roma → Amalfi → Firenze → Venezia → Diploma
- **Każdy dzień (≈ 10 min)**: hero ilustracja → mini dialog z TTS → słownictwo (5–8 słów) → 3–5 ćwiczeń → **pełna rozmowa**
- **Skrócony test poziomujący** (8 pytań) → propozycja od którego dnia zacząć
- **Tryb rozmowy** — czat z włoską postacią + ocena AI (mock z gotowym interfejsem na backend)
- **TTS po włosku** — kliknięcie 🔊 odtwarza wymowę (expo-speech, działa offline)
- **Powtórki** — fiszki ze słownictwem, algorytm trudności
- **Gamifikacja** — XP, streak, 10 odznak, ranking
- **Persystencja** — AsyncStorage
- **Animacje** — Reanimated 3 (przejścia, fiszki, konfetti, ring postępu)
- **Bezpieczne typy** — pełny TypeScript

## 🚀 Uruchomienie

```bash
cd parla-italiano
npm install
npx expo start --web    # przeglądarka
# lub
npx expo start          # potem zeskanuj QR w Expo Go na telefonie
```

**Wymagania:** Node.js 18+, npm.
Dla wersji webowej: nic więcej. Dla telefonu: aplikacja **Expo Go** (Android / iOS).

> ⚠️ Jeśli już była zainstalowana wersja v1, uruchom `npm install` ponownie — doszły dwie paczki: `expo-speech` i `expo-linear-gradient`.

## 🖼️ Ilustracje (opcjonalne)

Aplikacja działa od razu — `IllustrationHero` automatycznie pokazuje gradient w kolorach miasta, jeśli zdjęcia nie ma.

Aby aktywować dostarczone zdjęcia:
1. Zapisz 5 plików do `assets/illustrations/` jako `journal.jpg`, `cafe.jpg`, `vespa.jpg`, `menu.jpg`, `hotel.jpg` (zob. [`assets/illustrations/README.md`](assets/illustrations/README.md))
2. W [`src/theme/illustrations.ts`](src/theme/illustrations.ts) odkomentuj 5 linijek `require(...)`
3. Zrestartuj `npx expo start` (Metro lubi cache)

## 📂 Struktura

```
parla-italiano/
├── App.tsx
├── app.json, package.json, tsconfig.json, babel.config.js
├── assets/
│   └── illustrations/        ← 5 zdjęć hero (po wgraniu)
└── src/
    ├── components/           ← reusable UI
    │   ├── AudioButton.tsx       🔊 TTS po włosku (expo-speech)
    │   ├── Button.tsx
    │   ├── Card.tsx
    │   ├── ChatBubble.tsx
    │   ├── Confetti.tsx
    │   ├── DayCard.tsx           kafelek dnia
    │   ├── IllustrationHero.tsx  zdjęcie + gradient + tytuł
    │   ├── Mascot.tsx
    │   ├── PhraseRow.tsx         zdanie + tłumaczenie + 🔊
    │   ├── Pill.tsx
    │   ├── ProgressBar.tsx
    │   ├── ProgressRing.tsx      animowany ring 30 dni
    │   ├── ScreenContainer.tsx
    │   └── StreakBadge.tsx
    │
    ├── context/
    │   └── UserContext.tsx       📦 stan + akcje + persystencja
    │
    ├── data/                     ⬅️ TU DODAJESZ TREŚĆ
    │   ├── journeyDays.ts        🎯 30 DNI Z ZAWARTOŚCIĄ
    │   ├── placementTest.ts      8 pytań → start day
    │   └── badges.ts             10 odznak
    │
    ├── navigation/
    │   ├── AppNavigator.tsx      Stack + Tab Navigator
    │   └── types.ts
    │
    ├── screens/                  ← 12 ekranów
    │   ├── SplashScreen.tsx
    │   ├── OnboardingScreen.tsx       3 kroki + hero
    │   ├── PlacementTestScreen.tsx
    │   ├── PlacementResultScreen.tsx
    │   ├── HomeScreen.tsx             dziś + ring + roadmap
    │   ├── JourneyScreen.tsx          mapa 30 dni
    │   ├── DayScreen.tsx              ⭐ rdzeń: intro→listen→phrases→practice→conversation
    │   ├── ConversationListScreen.tsx
    │   ├── ConversationScreen.tsx
    │   ├── VocabularyReviewScreen.tsx fiszki
    │   ├── ProgressScreen.tsx         kalendarz, odznaki, ranking
    │   ├── ProfileScreen.tsx
    │   └── SettingsScreen.tsx
    │
    ├── storage/
    │   └── userStorage.ts        AsyncStorage
    │
    ├── theme/
    │   ├── colors.ts             🎨 paleta „Italian Summer" (terakota, ochra, oliwka)
    │   ├── typography.ts
    │   ├── spacing.ts
    │   ├── illustrations.ts      📸 rejestr 5 zdjęć (graceful fallback)
    │   └── index.ts
    │
    ├── types/
    │   └── index.ts              JourneyDay, Phrase, Conversation, UserState, ...
    │
    └── utils/
        ├── ai.ts                 ⬅️ MOCK AI — tu wpinasz prawdziwy backend
        ├── badges.ts
        ├── helpers.ts
        └── levelCalculator.ts    8 pytań → recommended start day
```

## 🧠 Jak działa nauka

### Test poziomujący (8 pytań)

| % poprawnych | Start od dnia |
|---|---|
| 0–25% | Dzień 1 (Buongiorno, Roma!) |
| 26–50% | Dzień 5 (Sì, no, va bene) |
| 51–75% | Dzień 10 (In viaggio: taxi e Vespa) |
| 76–100% | Dzień 15 (Check-in in hotel) |

### Pełen flow dnia

```
Hero ilustracja → Mini dialog (posłuchaj 🔊)
              → Słówka i zdania (posłuchaj 🔊, powtórz)
              → 3–5 mikro-ćwiczeń (multiple choice / wpisz / ułóż)
              → 🎬 Pełna rozmowa-czat (5–9 wymian)
              → 🎉 Konfetti + XP + odblokowanie następnego dnia
```

### Streak i XP

- **Streak**: codzienne zaliczenie dnia → +1; przerwa 1 dnia → reset do 1.
- **XP**: każdy dzień daje 18–100 XP; ćwiczenia w trybie rozmowy też dają drobne +5.
- **Odznaki**: ukończenie tygodnia, streak 3/7, 100/500 XP, diploma 30 dni.

## ➕ Jak dodać własny dzień?

1. Otwórz [`src/data/journeyDays.ts`](src/data/journeyDays.ts)
2. Dodaj nowy obiekt `JourneyDay` na końcu tablicy `JOURNEY_DAYS`
3. Zaktualizuj `TOTAL_DAYS` jeśli to potrzebne (jest auto-liczone)

## 🤖 Jak podłączyć prawdziwe AI?

Cała ocena odpowiedzi przechodzi przez [`src/utils/ai.ts`](src/utils/ai.ts):

```ts
export async function evaluateAnswer(userAnswer: string, expectedAnswer: string): Promise<AIResponse>
```

Mock zwraca `{ rating, correctedAnswer, explanation, scoreDelta }`. Aby podłączyć backend:

```ts
export async function evaluateAnswer(userAnswer, expectedAnswer) {
  const res = await fetch('https://twoj-backend.com/api/evaluate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userAnswer, expectedAnswer }),
  });
  return res.json();
}
```

UI nie wymaga żadnych zmian.

## 🎨 Motyw

Inspirowany toskańską terakotą i kremową kawą rzymskich barów.

| Kolor | Hex | Użycie |
|---|---|---|
| **terracotta** | `#C66B3D` | CTA, akcent |
| **ochre** | `#E8A93C` | XP, highlighty |
| **olive** | `#7A8B4F` | Sukces |
| **sangria** | `#A33B2A` | Błędy |
| **cream/sand** | `#FAF1E0` / `#F5E6CC` | Tła |
| **ink** | `#2A1F17` | Tekst |
| **skylight** | `#9CC8D9` | Niebo Amalfi |

Wszystko w [`src/theme/colors.ts`](src/theme/colors.ts).

## 🛠️ Co dalej (poza MVP)

- 🎙️ **Speech-to-text** — `expo-av` + Whisper API: mówisz → ocena wymowy
- 🧠 **AI live conversation** — Claude/GPT generuje dialogi dopasowane do dnia i celu
- ☁️ **Backend** — Supabase / własne API, sync postępu między urządzeniami
- 📲 **Notyfikacje** — `expo-notifications` (codzienne przypomnienia)
- 🎬 **Video** — krótkie scenki video z native speakerami
- 🌍 **i18n** — angielski / inne języki interfejsu

## 📄 Licencja

MIT — używaj jak chcesz w projektach komercyjnych i hobbystycznych.

---

**Buon viaggio! 🇮🇹**
