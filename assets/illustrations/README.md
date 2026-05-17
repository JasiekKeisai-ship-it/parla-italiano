# Ilustracje hero

Tutaj wgraj 5 ilustracji dostarczonych przez użytkownika:

| Plik | Co przedstawia | Gdzie używane |
|---|---|---|
| `journal.jpg` | Skórzany notes „30 Days to Italy" + cytryna i bilet | Splash, Onboarding, Home (gdy current day brak hero), Diploma |
| `cafe.jpg` | Kelner i kobieta w kawiarni w Rzymie | Dzień 2 — „Caffè della mattina", Dzień 17 |
| `vespa.jpg` | Żółta Vespa w Positano | Dzień 10 — „In viaggio: taxi e Vespa", Dzień 14 (recap Costiera) |
| `menu.jpg` | Zagubiony turysta z menu i kelner | Dzień 3, 8 — „Al ristorante", Dzień 29 |
| `hotel.jpg` | Recepcjonistka z kluczem w „Hotel Firenze" | Dzień 15 — „Check-in in hotel", Dzień 21 (recap Firenze) |

## Po wgraniu plików

Otwórz [`src/theme/illustrations.ts`](../../src/theme/illustrations.ts) i odkomentuj 5 linijek `require(...)`.

Aplikacja od razu zacznie pokazywać zdjęcia zamiast gradientowego fallbacku.

## Jeśli nie masz plików

Aplikacja działa też bez nich — `IllustrationHero` automatycznie pokaże ładny gradient w kolorach miasta + emoji w rogu.
