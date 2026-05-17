import { JourneyDay, Conversation, ConversationLine, Exercise, Phrase, Vocabulary } from '@/types';

/**
 * 30 dni od „Buongiorno" do płynnej rozmowy.
 *
 * Konwencja:
 *  - 5–8 zdań do nauki ("phrases")
 *  - ≤ 8 nowych słów ("vocabulary")
 *  - krótki dialog do posłuchania ("miniDialog")
 *  - 3–5 mikro-ćwiczeń ("practice")
 *  - jedna pełna rozmowa na koniec dnia ("finalConversation")
 *
 * Tygodnie: 1-Roma, 2-Amalfi/Napoli, 3-Firenze, 4-Venezia/Milano, 5-Recap.
 */

// Helpers do skracania definicji
const v = (id: string, italian: string, polish: string, example?: string, exampleTr?: string): Vocabulary => ({
  id, italian, polish, example, exampleTranslation: exampleTr,
});
const p = (italian: string, polish: string, context?: string): Phrase => ({ italian, polish, context });
const npc = (id: string, italian: string, polish: string): ConversationLine => ({ id, speaker: 'npc', italian, polish });
const uOpts = (id: string, polish: string, options: { italian: string; polish: string; correct: boolean }[]): ConversationLine => ({
  id, speaker: 'user', italian: '', polish, userOptions: options,
});
const uType = (id: string, polish: string, expected: string): ConversationLine => ({
  id, speaker: 'user', italian: '', polish, expectedAnswer: expected,
});

const ex = (id: string, type: Exercise['type'], prompt: string, correctAnswer: string, opts?: { options?: string[]; words?: string[]; hint?: string }): Exercise => ({
  id, type, prompt, correctAnswer, skillArea: 'conversation',
  ...(opts || {}),
});

// ===========================
//  Helper: tworzenie typowego dialogu finalnego
// ===========================
const conv = (id: string, title: string, scenario: string, emoji: string, heroImage: any, lines: ConversationLine[]): Conversation => ({
  id, title, scenario, emoji, heroImage, lines,
});

export const JOURNEY_DAYS: JourneyDay[] = [
  // ═══════════════════════════════════════════════════════
  // 🟠 TYDZIEŃ 1 — ROMA: PIERWSZE KROKI (super łagodny start)
  // ═══════════════════════════════════════════════════════
  {
    day: 1, week: 1, city: 'Roma',
    title: 'Ciao!',
    goal: 'Powiem „Cześć" i „Cześć, na razie"',
    heroImage: 'journal', emoji: '👋', estimatedMinutes: 12,
    xpReward: 20,
    grammarTip: '„Ciao" = cześć (i na powitanie, i na pożegnanie z kolegą).',
    vocabulary: [
      v('w1-1', 'ciao', 'cześć / pa'),
      v('w1-2', 'sì', 'tak'),
      v('w1-3', 'no', 'nie'),
      v('w1-4', 'grazie', 'dziękuję'),
      v('w1-5', 'prego', 'proszę (w odpowiedzi)'),
    ],
    phrases: [
      p('Ciao!', 'Cześć!', 'na powitanie i pożegnanie'),
      p('Sì, grazie.', 'Tak, dziękuję.'),
      p('No, grazie.', 'Nie, dziękuję.'),
      p('Grazie!', 'Dziękuję!'),
      p('Prego.', 'Proszę bardzo.', 'odpowiedź na „grazie"'),
    ],
    miniDialog: [
      npc('d1-1', 'Ciao!', 'Cześć!'),
      { id: 'd1-2', speaker: 'user', italian: 'Ciao!', polish: 'Cześć!' },
      npc('d1-3', 'Un caffè?', 'Kawę?'),
      { id: 'd1-4', speaker: 'user', italian: 'Sì, grazie!', polish: 'Tak, dziękuję!' },
      npc('d1-5', 'Prego!', 'Proszę bardzo!'),
    ],
    practice: [
      ex('p1-1', 'multiple_choice', '„Ciao" znaczy:', 'cześć', { options: ['dzień dobry', 'cześć', 'do widzenia', 'dziękuję'] }),
      ex('p1-2', 'multiple_choice', '„Grazie" znaczy:', 'dziękuję', { options: ['proszę', 'dziękuję', 'tak', 'nie'] }),
      ex('p1-3', 'multiple_choice', '„Sì" znaczy:', 'tak', { options: ['tak', 'nie', 'może', 'cześć'] }),
      ex('p1-4', 'multiple_choice', 'Co odpowiesz na „Grazie"?', 'Prego.', { options: ['Ciao.', 'Sì.', 'Prego.', 'No.'] }),
      ex('p1-5', 'multiple_choice', '„No" znaczy:', 'nie', { options: ['tak', 'nie', 'może', 'proszę'] }),
      ex('p1-6', 'translation', 'Cześć!', 'Ciao!'),
      ex('p1-7', 'translation', 'Tak, dziękuję.', 'Sì, grazie.'),
      ex('p1-8', 'translation', 'Nie, dziękuję.', 'No, grazie.'),
      ex('p1-9', 'fill_blank', 'Ktoś mówi „Grazie!" — odpowiadasz: ____', 'Prego'),
      ex('p1-10', 'fill_blank', 'Chcesz powiedzieć „tak": ____', 'Sì'),
      ex('p1-11', 'word_order', 'Ułóż: „Tak, dziękuję."', 'Sì, grazie', { words: ['Sì,', 'grazie'] }),
      ex('p1-12', 'word_order', 'Ułóż: „Nie, dziękuję."', 'No, grazie', { words: ['No,', 'grazie'] }),
      ex('p1-13', 'translation', 'Proszę bardzo.', 'Prego.'),
      ex('p1-14', 'fill_blank', 'Ktoś przynosi kawę — odpowiadasz: ____, grazie!', 'Sì'),
      ex('p1-15', 'word_order', 'Ułóż: „Cześć! Tak, dziękuję!"', 'Ciao! Sì, grazie!', { words: ['Ciao!', 'Sì,', 'grazie!'] }),
    ],
    finalConversation: conv('c-day1', 'Spotkanie w hostelu', 'Witasz się z nowym współlokatorem.', '👋', 'journal', [
      npc('cd1-1', 'Ciao!', 'Cześć!'),
      uOpts('cd1-2', 'Odpowiedz „cześć":', [
        { italian: 'Ciao!', polish: 'Cześć!', correct: true },
        { italian: 'Grazie.', polish: 'Dziękuję.', correct: false },
        { italian: 'No.', polish: 'Nie.', correct: false },
      ]),
      npc('cd1-3', 'Un caffè?', 'Kawę?'),
      uOpts('cd1-4', 'Powiedz „tak, dziękuję":', [
        { italian: 'Sì, grazie!', polish: 'Tak, dziękuję!', correct: true },
        { italian: 'Ciao!', polish: 'Cześć!', correct: false },
        { italian: 'No, no.', polish: 'Nie, nie.', correct: false },
      ]),
      npc('cd1-5', 'Prego!', 'Proszę bardzo!'),
    ]),
    bonusConversations: [
      conv('c-day1b', 'Druga osoba', 'Jeszcze ktoś cię wita.', '👋', 'journal', [
        npc('cd1b-1', 'Ciao!', 'Cześć!'),
        uOpts('cd1b-2', 'Przywitaj się:', [
          { italian: 'Ciao!', polish: 'Cześć!', correct: true },
          { italian: 'Prego.', polish: 'Proszę.', correct: false },
          { italian: 'Sì.', polish: 'Tak.', correct: false },
        ]),
        npc('cd1b-3', 'Acqua?', 'Wodę?'),
        uOpts('cd1b-4', 'Odmów grzecznie:', [
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: true },
          { italian: 'Ciao, ciao.', polish: 'Pa pa.', correct: false },
          { italian: 'Sì, no.', polish: 'Tak, nie.', correct: false },
        ]),
        npc('cd1b-5', 'Va bene!', 'OK!'),
      ]),
      conv('c-day1c', 'W hostelu wieczorem', 'Kelner pyta czy chcesz coś zamówić.', '🍺', 'journal', [
        npc('cd1c-1', 'Ciao! Vino?', 'Cześć! Wino?'),
        uOpts('cd1c-2', 'Odmów:', [
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: true },
          { italian: 'Sì, sì.', polish: 'Tak, tak.', correct: false },
          { italian: 'Prego.', polish: 'Proszę.', correct: false },
        ]),
        npc('cd1c-3', 'Acqua?', 'Woda?'),
        uOpts('cd1c-4', 'Potwierdź:', [
          { italian: 'Sì, grazie!', polish: 'Tak, dziękuję!', correct: true },
          { italian: 'No, ciao.', polish: 'Nie, cześć.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd1c-5', 'Prego!', 'Proszę bardzo!'),
        uOpts('cd1c-6', 'Podziękuj i powiedz pa:', [
          { italian: 'Grazie! Ciao!', polish: 'Dziękuję! Pa!', correct: true },
          { italian: 'No, no.', polish: 'Nie, nie.', correct: false },
          { italian: 'Sì, prego.', polish: 'Tak, proszę.', correct: false },
        ]),
      ]),
    ],
  },

  {
    day: 2, week: 1, city: 'Roma',
    title: 'Buongiorno!',
    goal: 'Przywitam się o różnych porach dnia',
    heroImage: 'cafe', emoji: '☀️', estimatedMinutes: 12,
    xpReward: 22,
    grammarTip: '„Buongiorno" do południa, „buonasera" po południu, „buonanotte" przed snem.',
    vocabulary: [
      v('w2-1', 'buongiorno', 'dzień dobry'),
      v('w2-2', 'buonasera', 'dobry wieczór'),
      v('w2-3', 'buonanotte', 'dobranoc'),
      v('w2-4', 'arrivederci', 'do widzenia'),
      v('w2-5', 'a presto', 'do zobaczenia wkrótce'),
    ],
    phrases: [
      p('Buongiorno!', 'Dzień dobry!', 'rano i przed południem'),
      p('Buonasera!', 'Dobry wieczór!', 'po 17:00'),
      p('Buonanotte.', 'Dobranoc.', 'przed snem'),
      p('Arrivederci!', 'Do widzenia!', 'oficjalnie'),
      p('Ciao, a presto!', 'Pa, do zobaczenia!'),
    ],
    miniDialog: [
      npc('d2-1', 'Buongiorno!', 'Dzień dobry!'),
      { id: 'd2-2', speaker: 'user', italian: 'Buongiorno!', polish: 'Dzień dobry!' },
      npc('d2-3', 'Arrivederci!', 'Do widzenia!'),
      { id: 'd2-4', speaker: 'user', italian: 'A presto!', polish: 'Do zobaczenia!' },
    ],
    practice: [
      ex('p2-1', 'multiple_choice', 'Rano mówisz:', 'Buongiorno', { options: ['Buonanotte', 'Buongiorno', 'A presto', 'Prego'] }),
      ex('p2-2', 'multiple_choice', 'Wieczorem mówisz:', 'Buonasera', { options: ['Buongiorno', 'Buonasera', 'Ciao', 'Sì'] }),
      ex('p2-3', 'multiple_choice', 'Przed snem mówisz:', 'Buonanotte', { options: ['Buongiorno', 'Buonanotte', 'Arrivederci', 'Grazie'] }),
      ex('p2-4', 'multiple_choice', '„Arrivederci" znaczy:', 'do widzenia', { options: ['cześć', 'do widzenia', 'dziękuję', 'dzień dobry'] }),
      ex('p2-5', 'multiple_choice', 'Co odpowiesz na „Buongiorno"?', 'Buongiorno!', { options: ['Buonanotte!', 'Grazie.', 'Buongiorno!', 'No.'] }),
      ex('p2-6', 'multiple_choice', '„A presto" znaczy:', 'do zobaczenia wkrótce', { options: ['proszę', 'do zobaczenia wkrótce', 'dobranoc', 'tak'] }),
      ex('p2-7', 'translation', 'Dzień dobry!', 'Buongiorno!'),
      ex('p2-8', 'translation', 'Dobranoc.', 'Buonanotte.'),
      ex('p2-9', 'translation', 'Do widzenia!', 'Arrivederci!'),
      ex('p2-10', 'fill_blank', 'Wieczorem witasz: ____', 'Buonasera'),
      ex('p2-11', 'word_order', 'Ułóż: „Pa, do zobaczenia!"', 'Ciao, a presto', { words: ['Ciao,', 'a', 'presto'] }),
      ex('p2-12', 'word_order', 'Ułóż: „Dzień dobry, dziękuję."', 'Buongiorno, grazie', { words: ['Buongiorno,', 'grazie'] }),
      ex('p2-13', 'translation', 'Pa, do zobaczenia wkrótce!', 'Ciao, a presto!'),
      ex('p2-14', 'fill_blank', 'Przed snem mówisz: ____', 'Buonanotte'),
      ex('p2-15', 'word_order', 'Ułóż: „Dobry wieczór, do widzenia!"', 'Buonasera, arrivederci', { words: ['Buonasera,', 'arrivederci'] }),
    ],
    finalConversation: conv('c-day2', 'Poranna kawa', 'Wchodzisz do baru rano.', '☕', 'cafe', [
      npc('cd2-1', 'Buongiorno!', 'Dzień dobry!'),
      uOpts('cd2-2', 'Odpowiedz odpowiednim powitaniem:', [
        { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: true },
        { italian: 'Buonanotte!', polish: 'Dobranoc!', correct: false },
        { italian: 'Arrivederci!', polish: 'Do widzenia!', correct: false },
      ]),
      npc('cd2-3', 'Un caffè?', 'Kawę?'),
      uOpts('cd2-4', 'Powiedz „tak, dziękuję":', [
        { italian: 'Sì, grazie.', polish: 'Tak, dziękuję.', correct: true },
        { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        { italian: 'No, ciao.', polish: 'Nie, cześć.', correct: false },
      ]),
      npc('cd2-5', 'Prego. Arrivederci!', 'Proszę. Do widzenia!'),
      uOpts('cd2-6', 'Pożegnaj się:', [
        { italian: 'Arrivederci!', polish: 'Do widzenia!', correct: true },
        { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
        { italian: 'Sì.', polish: 'Tak.', correct: false },
      ]),
    ]),
    bonusConversations: [
      conv('c-day2b', 'Wieczór w hotelu', 'Spotykasz recepcjonistę wieczorem.', '🌙', 'hotel', [
        npc('cd2b-1', 'Buonasera!', 'Dobry wieczór!'),
        uOpts('cd2b-2', 'Odpowiedz odpowiednio:', [
          { italian: 'Buonasera!', polish: 'Dobry wieczór!', correct: true },
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
          { italian: 'Ciao!', polish: 'Cześć!', correct: false },
        ]),
        npc('cd2b-3', 'Tutto bene?', 'Wszystko dobrze?'),
        uOpts('cd2b-4', 'Powiedz „tak, dziękuję":', [
          { italian: 'Sì, grazie.', polish: 'Tak, dziękuję.', correct: true },
          { italian: 'No, prego.', polish: 'Nie, proszę.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd2b-5', 'Buonanotte!', 'Dobranoc!'),
        uOpts('cd2b-6', 'Pożegnaj się przed snem:', [
          { italian: 'Buonanotte!', polish: 'Dobranoc!', correct: true },
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
          { italian: 'Prego.', polish: 'Proszę.', correct: false },
        ]),
      ]),
      conv('c-day2c', 'Poranek w kawiarni', 'Wracasz rano po kawę.', '☀️', 'cafe', [
        npc('cd2c-1', 'Buongiorno!', 'Dzień dobry!'),
        uOpts('cd2c-2', 'Odpowiedz:', [
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: true },
          { italian: 'Buonanotte!', polish: 'Dobranoc!', correct: false },
          { italian: 'Arrivederci!', polish: 'Do widzenia!', correct: false },
        ]),
        npc('cd2c-3', 'Solito caffè?', 'Jak zwykle kawa?'),
        uOpts('cd2c-4', 'Potwierdź:', [
          { italian: 'Sì, grazie!', polish: 'Tak, dziękuję!', correct: true },
          { italian: 'Buonasera.', polish: 'Dobry wieczór.', correct: false },
          { italian: 'No, prego.', polish: 'Nie, proszę.', correct: false },
        ]),
        npc('cd2c-5', 'Prego! A presto!', 'Proszę! Do zobaczenia!'),
        uOpts('cd2c-6', 'Pożegnaj się:', [
          { italian: 'Arrivederci, a presto!', polish: 'Do widzenia, do zobaczenia!', correct: true },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
          { italian: 'Ciao, no.', polish: 'Cześć, nie.', correct: false },
        ]),
      ]),
    ],
  },

  {
    day: 3, week: 1, city: 'Roma',
    title: 'Mi chiamo...',
    goal: 'Powiem jak się nazywam i zapytam o imię',
    emoji: '🙋', estimatedMinutes: 12, xpReward: 22,
    grammarTip: '„Mi chiamo" = nazywam się. „Come ti chiami?" = jak masz na imię?',
    vocabulary: [
      v('w3-1', 'mi chiamo', 'nazywam się'),
      v('w3-2', 'come ti chiami?', 'jak masz na imię?'),
      v('w3-3', 'piacere', 'miło mi'),
      v('w3-4', 'e tu?', 'a ty?'),
    ],
    phrases: [
      p('Mi chiamo Anna.', 'Nazywam się Anna.'),
      p('Come ti chiami?', 'Jak masz na imię?'),
      p('Piacere!', 'Miło mi!'),
      p('E tu?', 'A ty?'),
      p('Mi chiamo Luca, e tu?', 'Nazywam się Luca, a ty?', 'pełne przedstawienie się z pytaniem zwrotnym'),
    ],
    miniDialog: [
      npc('d3-1', 'Ciao! Come ti chiami?', 'Cześć! Jak masz na imię?'),
      { id: 'd3-2', speaker: 'user', italian: 'Mi chiamo Marco. E tu?', polish: 'Nazywam się Marco. A ty?' },
      npc('d3-3', 'Mi chiamo Giulia. Piacere!', 'Nazywam się Giulia. Miło mi!'),
    ],
    practice: [
      ex('p3-1', 'multiple_choice', '„Mi chiamo" znaczy:', 'nazywam się', { options: ['jestem', 'nazywam się', 'mam', 'idę'] }),
      ex('p3-2', 'multiple_choice', '„Come ti chiami?" znaczy:', 'jak masz na imię?', { options: ['gdzie jesteś?', 'jak masz na imię?', 'ile lat?', 'co robisz?'] }),
      ex('p3-3', 'multiple_choice', '„Piacere" znaczy:', 'miło mi', { options: ['dziękuję', 'cześć', 'miło mi', 'tak'] }),
      ex('p3-4', 'multiple_choice', '„E tu?" znaczy:', 'a ty?', { options: ['gdzie?', 'a ty?', 'kiedy?', 'dlaczego?'] }),
      ex('p3-5', 'multiple_choice', 'Co odpowiesz na „Come ti chiami?"', 'Mi chiamo Marco.', { options: ['Sì, grazie.', 'Mi chiamo Marco.', 'Buonanotte.', 'Prego.'] }),
      ex('p3-6', 'translation', 'Nazywam się Anna.', 'Mi chiamo Anna.'),
      ex('p3-7', 'translation', 'Miło mi!', 'Piacere!'),
      ex('p3-8', 'translation', 'Jak masz na imię?', 'Come ti chiami?'),
      ex('p3-9', 'fill_blank', '____ chiamo Luca. (nazywam się)', 'Mi'),
      ex('p3-10', 'fill_blank', 'Come ____ chiami?', 'ti'),
      ex('p3-11', 'word_order', 'Ułóż: „Cześć, nazywam się Anna."', 'Ciao, mi chiamo Anna', { words: ['Ciao,', 'mi', 'chiamo', 'Anna'] }),
      ex('p3-12', 'word_order', 'Ułóż: „Miło mi, a ty?"', 'Piacere, e tu?', { words: ['Piacere,', 'e', 'tu?'] }),
      ex('p3-13', 'translation', 'A ty?', 'E tu?'),
      ex('p3-14', 'fill_blank', 'Powiedz „miło mi": ____!', 'Piacere'),
      ex('p3-15', 'word_order', 'Ułóż: „Cześć! Jak masz na imię?"', 'Ciao! Come ti chiami?', { words: ['Ciao!', 'Come', 'ti', 'chiami?'] }),
    ],
    finalConversation: conv('c-day3', 'Pierwsze poznanie', 'Spotykasz kogoś w hostelu.', '🙋', 'journal', [
      npc('cd3-1', 'Ciao! Come ti chiami?', 'Cześć! Jak masz na imię?'),
      uOpts('cd3-2', 'Przedstaw się:', [
        { italian: 'Mi chiamo Anna. E tu?', polish: 'Nazywam się Anna. A ty?', correct: true },
        { italian: 'Buonanotte!', polish: 'Dobranoc!', correct: false },
        { italian: 'Grazie, prego.', polish: 'Dziękuję, proszę.', correct: false },
      ]),
      npc('cd3-3', 'Mi chiamo Luca. Piacere!', 'Nazywam się Luca. Miło mi!'),
      uOpts('cd3-4', 'Odpowiedz „miło mi":', [
        { italian: 'Piacere!', polish: 'Miło mi!', correct: true },
        { italian: 'Arrivederci.', polish: 'Do widzenia.', correct: false },
        { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
      ]),
      npc('cd3-5', 'A presto!', 'Do zobaczenia!'),
    ]),
    bonusConversations: [
      conv('c-day3b', 'Na plaży', 'Ktoś koło ciebie zaczyna rozmowę.', '🏖️', undefined, [
        npc('cd3b-1', 'Buongiorno! Come ti chiami?', 'Dzień dobry! Jak masz na imię?'),
        uOpts('cd3b-2', 'Odpowiedz pełnym zdaniem:', [
          { italian: 'Mi chiamo Marco.', polish: 'Nazywam się Marco.', correct: true },
          { italian: 'Sì, grazie.', polish: 'Tak, dziękuję.', correct: false },
          { italian: 'Prego.', polish: 'Proszę.', correct: false },
        ]),
        npc('cd3b-3', 'Piacere, Marco! Io sono Sofia.', 'Miło mi, Marco! Ja jestem Sofia.'),
        uOpts('cd3b-4', 'Odpowiedz „miło mi":', [
          { italian: 'Piacere!', polish: 'Miło mi!', correct: true },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
          { italian: 'No.', polish: 'Nie.', correct: false },
        ]),
        npc('cd3b-5', 'A presto, Marco!', 'Do zobaczenia, Marco!'),
        uOpts('cd3b-6', 'Pożegnaj się:', [
          { italian: 'Ciao, a presto!', polish: 'Pa, do zobaczenia!', correct: true },
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
          { italian: 'Grazie.', polish: 'Dziękuję.', correct: false },
        ]),
      ]),
      conv('c-day3c', 'W muzeum', 'Strażnik pyta o twoje imię.', '🏛️', 'journal', [
        npc('cd3c-1', 'Ciao! Come si chiama?', 'Cześć! Jak się pan/pani nazywa?'),
        uOpts('cd3c-2', 'Przedstaw się:', [
          { italian: 'Mi chiamo Anna.', polish: 'Nazywam się Anna.', correct: true },
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
          { italian: 'Prego.', polish: 'Proszę.', correct: false },
        ]),
        npc('cd3c-3', 'Piacere, io sono Marco.', 'Miło mi, ja jestem Marco.'),
        uOpts('cd3c-4', 'Odpowiedz „miło mi":', [
          { italian: 'Piacere!', polish: 'Miło mi!', correct: true },
          { italian: 'Arrivederci.', polish: 'Do widzenia.', correct: false },
          { italian: 'Sì.', polish: 'Tak.', correct: false },
        ]),
      ]),
    ],
  },

  {
    day: 4, week: 1, city: 'Roma',
    title: 'Uno, due, tre',
    goal: 'Policzę po włosku do pięciu',
    emoji: '🔢', estimatedMinutes: 11, xpReward: 22,
    grammarTip: 'Liczby do 5 to fundament — przy zamówieniach i gestach.',
    vocabulary: [
      v('w4-1', 'uno', 'jeden'),
      v('w4-2', 'due', 'dwa'),
      v('w4-3', 'tre', 'trzy'),
      v('w4-4', 'quattro', 'cztery'),
      v('w4-5', 'cinque', 'pięć'),
    ],
    phrases: [
      p('Uno, due, tre.', 'Raz, dwa, trzy.'),
      p('Due, per favore.', 'Dwa, proszę.'),
      p('Tre caffè.', 'Trzy kawy.'),
      p('Cinque, grazie.', 'Pięć, dziękuję.'),
      p('Quattro persone.', 'Cztery osoby.'),
    ],
    miniDialog: [
      npc('d4-1', 'Quanti caffè?', 'Ile kaw?'),
      { id: 'd4-2', speaker: 'user', italian: 'Due, per favore.', polish: 'Dwa, proszę.' },
      npc('d4-3', 'Perfetto!', 'Świetnie!'),
    ],
    practice: [
      ex('p4-1', 'multiple_choice', '„Due" znaczy:', '2', { options: ['1', '2', '3', '4'] }),
      ex('p4-2', 'multiple_choice', '„Cinque" znaczy:', '5', { options: ['3', '4', '5', '6'] }),
      ex('p4-3', 'multiple_choice', '„Uno" znaczy:', '1', { options: ['1', '2', '3', '0'] }),
      ex('p4-4', 'multiple_choice', '„Quattro" znaczy:', '4', { options: ['2', '3', '4', '5'] }),
      ex('p4-5', 'multiple_choice', '„Tre" znaczy:', '3', { options: ['2', '3', '4', '5'] }),
      ex('p4-6', 'multiple_choice', 'Jak powiesz „2 kawy"?', 'due caffè', { options: ['uno caffè', 'due caffè', 'tre caffè', 'cinque caffè'] }),
      ex('p4-7', 'translation', 'Dwa, proszę.', 'Due, per favore.'),
      ex('p4-8', 'translation', 'Pięć, dziękuję.', 'Cinque, grazie.'),
      ex('p4-9', 'translation', 'Trzy kawy.', 'Tre caffè.'),
      ex('p4-10', 'fill_blank', '____, due, tre.', 'Uno'),
      ex('p4-11', 'fill_blank', 'Tre, ____, cinque.', 'quattro'),
      ex('p4-12', 'word_order', 'Ułóż: „Cztery osoby, proszę."', 'Quattro persone, per favore', { words: ['Quattro', 'persone,', 'per', 'favore'] }),
      ex('p4-13', 'translation', 'Pięć kaw.', 'Cinque caffè.'),
      ex('p4-14', 'fill_blank', 'Uno, due, ____, quattro, cinque.', 'tre'),
      ex('p4-15', 'word_order', 'Ułóż: „Trzy, dziękuję."', 'Tre, grazie', { words: ['Tre,', 'grazie'] }),
    ],
    finalConversation: conv('c-day4', 'W kawiarni', 'Zamawiasz dla siebie i znajomych.', '☕', 'cafe', [
      npc('cd4-1', 'Buongiorno! Quanti caffè?', 'Dzień dobry! Ile kaw?'),
      uOpts('cd4-2', 'Powiedz „dwa, proszę":', [
        { italian: 'Due, per favore.', polish: 'Dwa, proszę.', correct: true },
        { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        { italian: 'No, cinque.', polish: 'Nie, pięć.', correct: false },
      ]),
      npc('cd4-3', 'Va bene. E acqua?', 'OK. A woda?'),
      uOpts('cd4-4', 'Powiedz „trzy":', [
        { italian: 'Tre, grazie.', polish: 'Trzy, dziękuję.', correct: true },
        { italian: 'Uno, no.', polish: 'Jeden, nie.', correct: false },
        { italian: 'Prego.', polish: 'Proszę.', correct: false },
      ]),
      npc('cd4-5', 'Subito!', 'Już!'),
    ]),
    bonusConversations: [
      conv('c-day4b', 'Stolik dla...', 'Wchodzisz do restauracji.', '🍽️', 'menu', [
        npc('cd4b-1', 'Buonasera! Per quante persone?', 'Dobry wieczór! Dla ilu osób?'),
        uOpts('cd4b-2', 'Powiedz „dla czterech":', [
          { italian: 'Per quattro, per favore.', polish: 'Dla czterech, proszę.', correct: true },
          { italian: 'Buongiorno.', polish: 'Dzień dobry.', correct: false },
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
        ]),
        npc('cd4b-3', 'E vino? Quante bottiglie?', 'A wino? Ile butelek?'),
        uOpts('cd4b-4', 'Powiedz „dwie":', [
          { italian: 'Due, grazie.', polish: 'Dwie, dziękuję.', correct: true },
          { italian: 'Cinque, no.', polish: 'Pięć, nie.', correct: false },
          { italian: 'Tre, ciao.', polish: 'Trzy, cześć.', correct: false },
        ]),
        npc('cd4b-5', 'Perfetto!', 'Świetnie!'),
        uOpts('cd4b-6', 'Podziękuj:', [
          { italian: 'Grazie!', polish: 'Dziękuję!', correct: true },
          { italian: 'No!', polish: 'Nie!', correct: false },
          { italian: 'Buonanotte!', polish: 'Dobranoc!', correct: false },
        ]),
      ]),
      conv('c-day4c', 'Kasa w sklepie', 'Pytają ile sztuk kupujesz.', '🛒', undefined, [
        npc('cd4c-1', 'Quante?', 'Ile?'),
        uOpts('cd4c-2', 'Powiedz „pięć":', [
          { italian: 'Cinque, per favore.', polish: 'Pięć, proszę.', correct: true },
          { italian: 'Uno, ciao.', polish: 'Jeden, pa.', correct: false },
          { italian: 'Buongiorno.', polish: 'Dzień dobry.', correct: false },
        ]),
        npc('cd4c-3', 'Altro?', 'Coś jeszcze?'),
        uOpts('cd4c-4', 'Odmów grzecznie:', [
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: true },
          { italian: 'Sì, tre.', polish: 'Tak, trzy.', correct: false },
          { italian: 'Prego.', polish: 'Proszę.', correct: false },
        ]),
        npc('cd4c-5', 'Grazie!', 'Dziękuję!'),
        uOpts('cd4c-6', 'Odpowiedz:', [
          { italian: 'Prego!', polish: 'Proszę bardzo!', correct: true },
          { italian: 'No, no.', polish: 'Nie, nie.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
      ]),
    ],
  },

  {
    day: 5, week: 1, city: 'Roma',
    title: 'Un caffè, per favore',
    goal: 'Zamówię espresso po włosku',
    heroImage: 'cafe', emoji: '☕', estimatedMinutes: 11, xpReward: 22,
    grammarTip: '„Per favore" = proszę (gdy o coś prosisz).',
    vocabulary: [
      v('w5-1', 'un caffè', 'kawa / espresso'),
      v('w5-2', 'un cappuccino', 'cappuccino'),
      v('w5-3', "un'acqua", 'woda'),
      v('w5-4', 'per favore', 'proszę'),
      v('w5-5', 'vorrei', 'chciałbym/-łabym'),
    ],
    phrases: [
      p('Un caffè, per favore.', 'Kawę, proszę.'),
      p('Vorrei un cappuccino.', 'Chciałbym/-łabym cappuccino.'),
      p("Un'acqua, grazie.", 'Wodę, dziękuję.'),
      p('Due caffè, per favore.', 'Dwie kawy, proszę.'),
      p('Grazie, arrivederci.', 'Dziękuję, do widzenia.'),
    ],
    miniDialog: [
      npc('d5-1', 'Buongiorno! Cosa prende?', 'Dzień dobry! Co pan/pani zamawia?'),
      { id: 'd5-2', speaker: 'user', italian: 'Un caffè, per favore.', polish: 'Kawę, proszę.' },
      npc('d5-3', 'Subito!', 'Już!'),
    ],
    practice: [
      ex('p5-1', 'multiple_choice', '„Un caffè" znaczy:', 'kawa / espresso', { options: ['woda', 'kawa / espresso', 'cappuccino', 'piwo'] }),
      ex('p5-2', 'multiple_choice', '„Per favore" znaczy:', 'proszę', { options: ['dziękuję', 'proszę', 'tak', 'cześć'] }),
      ex('p5-3', 'multiple_choice', '„Vorrei" znaczy:', 'chciałbym', { options: ['mam', 'jestem', 'chciałbym', 'idę'] }),
      ex('p5-4', 'multiple_choice', 'Zamawiasz wodę:', "Un'acqua, per favore.", { options: ['Un caffè, per favore.', "Un'acqua, per favore.", 'Buongiorno!', 'Grazie.'] }),
      ex('p5-5', 'multiple_choice', 'Co odpowiesz na „Cosa prende?"', 'Vorrei un caffè.', { options: ['Mi chiamo Anna.', 'Vorrei un caffè.', 'Buonanotte.', 'Sì.'] }),
      ex('p5-6', 'multiple_choice', 'Po włosku „cappuccino" to:', 'cappuccino', { options: ['kawa zwykła', 'cappuccino', 'herbata', 'sok'] }),
      ex('p5-7', 'translation', 'Kawę, proszę.', 'Un caffè, per favore.'),
      ex('p5-8', 'translation', 'Chciałbym cappuccino.', 'Vorrei un cappuccino.'),
      ex('p5-9', 'translation', 'Wodę, dziękuję.', "Un'acqua, grazie."),
      ex('p5-10', 'fill_blank', 'Un caffè, per ____.', 'favore'),
      ex('p5-11', 'fill_blank', '____ un cappuccino. (chciałbym)', 'Vorrei'),
      ex('p5-12', 'word_order', 'Ułóż: „Dwie kawy, proszę."', 'Due caffè, per favore', { words: ['Due', 'caffè,', 'per', 'favore'] }),
      ex('p5-13', 'translation', "Chciałabym wodę, proszę.", "Vorrei un'acqua, per favore."),
      ex('p5-14', 'fill_blank', 'Un caffè, ____ favore.', 'per'),
      ex('p5-15', 'word_order', 'Ułóż: „Chciałbym cappuccino i wodę."', "Vorrei un cappuccino e un'acqua", { words: ['Vorrei', 'un', "cappuccino", 'e', "un'acqua"] }),
    ],
    finalConversation: conv('c-day5', 'W barze rano', 'Pierwsza kawa we Włoszech.', '☕', 'cafe', [
      npc('cd5-1', 'Buongiorno! Cosa prende?', 'Dzień dobry! Co pan/pani zamawia?'),
      uOpts('cd5-2', 'Zamów kawę:', [
        { italian: 'Un caffè, per favore.', polish: 'Kawę, proszę.', correct: true },
        { italian: 'Mi chiamo Anna.', polish: 'Nazywam się Anna.', correct: false },
        { italian: 'Buonanotte!', polish: 'Dobranoc!', correct: false },
      ]),
      npc('cd5-3', 'Subito! Altro?', 'Już! Coś jeszcze?'),
      uOpts('cd5-4', 'Poproś o wodę:', [
        { italian: "Un'acqua, per favore.", polish: 'Wodę, proszę.', correct: true },
        { italian: 'Sì, no.', polish: 'Tak, nie.', correct: false },
        { italian: 'Arrivederci.', polish: 'Do widzenia.', correct: false },
      ]),
      npc('cd5-5', 'Perfetto. Tre euro.', 'Świetnie. Trzy euro.'),
      uOpts('cd5-6', 'Podziękuj i pożegnaj się:', [
        { italian: 'Grazie, arrivederci!', polish: 'Dziękuję, do widzenia!', correct: true },
        { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
        { italian: 'Prego, no.', polish: 'Proszę, nie.', correct: false },
      ]),
    ]),
    bonusConversations: [
      conv('c-day5b', 'Cappuccino z koleżanką', 'Zamawiacie razem.', '☕', 'cafe', [
        npc('cd5b-1', 'Buongiorno! Cosa prendete?', 'Dzień dobry! Co zamawiacie?'),
        uOpts('cd5b-2', 'Zamów dwa cappuccino:', [
          { italian: 'Due cappuccini, per favore.', polish: 'Dwa cappuccino, proszę.', correct: true },
          { italian: 'Un caffè.', polish: 'Jedna kawa.', correct: false },
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
        ]),
        npc('cd5b-3', 'Subito! Acqua?', 'Już! Woda?'),
        uOpts('cd5b-4', 'Powiedz „tak, dziękuję":', [
          { italian: 'Sì, grazie.', polish: 'Tak, dziękuję.', correct: true },
          { italian: 'No, vorrei.', polish: 'Nie, chciałbym.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd5b-5', 'Prego!', 'Proszę bardzo!'),
      ]),
      conv('c-day5c', 'Barista przy kasie', 'Płacisz za kawę.', '💳', 'cafe', [
        npc('cd5c-1', 'Un caffè, due euro.', 'Kawa, dwa euro.'),
        uOpts('cd5c-2', 'Podziękuj:', [
          { italian: 'Grazie!', polish: 'Dziękuję!', correct: true },
          { italian: 'Ciao, no.', polish: 'Cześć, nie.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd5c-3', 'Prego! Vuole anche un\'acqua?', 'Proszę! Chce pan też wodę?'),
        uOpts('cd5c-4', 'Tak, poproś:', [
          { italian: "Sì, un'acqua, grazie.", polish: 'Tak, wodę, dziękuję.', correct: true },
          { italian: 'No, arrivederci.', polish: 'Nie, do widzenia.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd5c-5', 'Arrivederci!', 'Do widzenia!'),
        uOpts('cd5c-6', 'Pożegnaj się:', [
          { italian: 'Arrivederci!', polish: 'Do widzenia!', correct: true },
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
          { italian: 'Sì, no.', polish: 'Tak, nie.', correct: false },
        ]),
      ]),
    ],
  },

  {
    day: 6, week: 1, city: 'Roma',
    title: 'Va bene!',
    goal: 'Powiem „dobrze", „przepraszam", „nie rozumiem"',
    emoji: '👌', estimatedMinutes: 11, xpReward: 22,
    grammarTip: '„Va bene" to magiczne „OK". Włosi używają go cały czas.',
    vocabulary: [
      v('w6-1', 'va bene', 'OK / dobrze'),
      v('w6-2', 'scusi', 'przepraszam'),
      v('w6-3', 'mi dispiace', 'przykro mi'),
      v('w6-4', 'non capisco', 'nie rozumiem'),
      v('w6-5', 'ripeti, per favore', 'powtórz, proszę'),
    ],
    phrases: [
      p('Va bene!', 'OK!'),
      p('Scusi!', 'Przepraszam!', 'do nieznajomego'),
      p('Mi dispiace.', 'Przykro mi.'),
      p('Non capisco.', 'Nie rozumiem.'),
      p('Ripeti, per favore.', 'Powtórz, proszę.'),
    ],
    miniDialog: [
      npc('d6-1', 'Buongiorno! Cappuccino?', 'Dzień dobry! Cappuccino?'),
      { id: 'd6-2', speaker: 'user', italian: 'Scusi, non capisco.', polish: 'Przepraszam, nie rozumiem.' },
      npc('d6-3', 'Cap-puc-ci-no.', 'Cap-puc-ci-no.'),
      { id: 'd6-4', speaker: 'user', italian: 'Ah, va bene! Sì, grazie.', polish: 'A, OK! Tak, dziękuję.' },
    ],
    practice: [
      ex('p6-1', 'multiple_choice', '„Va bene" znaczy:', 'OK', { options: ['nie', 'OK', 'cześć', 'dziękuję'] }),
      ex('p6-2', 'multiple_choice', '„Scusi" znaczy:', 'przepraszam', { options: ['dziękuję', 'przepraszam', 'tak', 'OK'] }),
      ex('p6-3', 'multiple_choice', '„Non capisco" znaczy:', 'nie rozumiem', { options: ['nie wiem', 'nie rozumiem', 'nie chcę', 'nie mogę'] }),
      ex('p6-4', 'multiple_choice', '„Mi dispiace" znaczy:', 'przykro mi', { options: ['miło mi', 'przykro mi', 'cieszę się', 'jestem'] }),
      ex('p6-5', 'multiple_choice', 'Co powiesz, gdy nie rozumiesz?', 'Non capisco.', { options: ['Va bene!', 'Non capisco.', 'Grazie.', 'Sì.'] }),
      ex('p6-6', 'multiple_choice', 'Jak grzecznie poprosisz o powtórzenie?', 'Ripeti, per favore.', { options: ['Ciao!', 'No.', 'Ripeti, per favore.', 'Buonanotte.'] }),
      ex('p6-7', 'translation', 'OK!', 'Va bene!'),
      ex('p6-8', 'translation', 'Przepraszam!', 'Scusi!'),
      ex('p6-9', 'translation', 'Nie rozumiem.', 'Non capisco.'),
      ex('p6-10', 'fill_blank', '____ capisco. (nie rozumiem)', 'Non'),
      ex('p6-11', 'fill_blank', 'Mi ____. (przykro mi)', 'dispiace'),
      ex('p6-12', 'word_order', 'Ułóż: „Powtórz, proszę."', 'Ripeti, per favore', { words: ['Ripeti,', 'per', 'favore'] }),
      ex('p6-13', 'translation', 'Powtórz, proszę.', 'Ripeti, per favore.'),
      ex('p6-14', 'fill_blank', '____ bene! (OK)', 'Va'),
      ex('p6-15', 'word_order', 'Ułóż: „Przepraszam, nie rozumiem."', 'Scusi, non capisco', { words: ['Scusi,', 'non', 'capisco'] }),
    ],
    finalConversation: conv('c-day6', 'W tłumie turystów', 'Ktoś mówi do ciebie szybko.', '🤷', undefined, [
      npc('cd6-1', 'Buongiorno! Vorrebbe vedere il menù?', 'Dzień dobry! Chciałby pan zobaczyć menu?'),
      uOpts('cd6-2', 'Powiedz że nie rozumiesz:', [
        { italian: 'Scusi, non capisco.', polish: 'Przepraszam, nie rozumiem.', correct: true },
        { italian: 'Sì, grazie!', polish: 'Tak, dziękuję!', correct: false },
        { italian: 'Buonanotte!', polish: 'Dobranoc!', correct: false },
      ]),
      npc('cd6-3', 'Il menù?', 'Menu?'),
      uOpts('cd6-4', 'Powiedz „a, OK":', [
        { italian: 'Ah, va bene! Sì, grazie.', polish: 'A, OK! Tak, dziękuję.', correct: true },
        { italian: 'No, ciao.', polish: 'Nie, cześć.', correct: false },
        { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
      ]),
      npc('cd6-5', 'Prego!', 'Proszę bardzo!'),
    ]),
    bonusConversations: [
      conv('c-day6b', 'Pomyłka na ulicy', 'Wpadasz na kogoś.', '🚶', undefined, [
        uOpts('cd6b-1', 'Przeproś:', [
          { italian: 'Scusi!', polish: 'Przepraszam!', correct: true },
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
          { italian: 'Grazie.', polish: 'Dziękuję.', correct: false },
        ]),
        npc('cd6b-2', 'Tutto bene? Hai fretta?', 'Wszystko ok? Spieszysz się?'),
        uOpts('cd6b-3', 'Nie zrozumiałeś — powiedz to:', [
          { italian: 'Scusi, non capisco.', polish: 'Przepraszam, nie rozumiem.', correct: true },
          { italian: 'Va bene!', polish: 'OK!', correct: false },
          { italian: 'Sì, no.', polish: 'Tak, nie.', correct: false },
        ]),
        npc('cd6b-4', 'Tutto bene?', 'Wszystko ok?'),
        uOpts('cd6b-5', 'Powiedz „tak, OK":', [
          { italian: 'Sì, va bene!', polish: 'Tak, OK!', correct: true },
          { italian: 'No, mi dispiace.', polish: 'Nie, przykro mi.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd6b-6', 'A presto!', 'Do zobaczenia!'),
      ]),
      conv('c-day6c', 'Wolniejsza rozmowa', 'Prosisz o wolniejsze mówienie.', '🗣️', undefined, [
        npc('cd6c-1', 'Allora, lei viene da lontano, vero?', 'A więc pan/pani jest z daleka, prawda?'),
        uOpts('cd6c-2', 'Powiedz że nie rozumiesz:', [
          { italian: 'Scusi, non capisco.', polish: 'Przepraszam, nie rozumiem.', correct: true },
          { italian: 'Sì, grazie.', polish: 'Tak, dziękuję.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd6c-3', 'Ah! Parla italiano?', 'Ah! Mówi pan po włosku?'),
        uOpts('cd6c-4', 'Powiedz „trochę":', [
          { italian: 'Un poco.', polish: 'Trochę.', correct: true },
          { italian: 'Va bene!', polish: 'OK!', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd6c-5', 'Va bene! A presto!', 'OK! Do zobaczenia!'),
      ]),
    ],
  },

  {
    day: 7, week: 1, city: 'Roma',
    title: 'Recap: tydzień Roma',
    goal: 'Połączę wszystko z tygodnia w jedną rozmowę',
    emoji: '🏛️', estimatedMinutes: 14, xpReward: 35,
    grammarTip: 'Brawo! Cały tydzień podstaw za tobą. Czas to złożyć w naturalny dialog.',
    vocabulary: [
      v('w7-1', 'mi piace', 'podoba mi się'),
      v('w7-2', 'molto bene', 'bardzo dobrze'),
      v('w7-3', 'a presto', 'do zobaczenia'),
      v('w7-4', 'che bello!', 'jak fajnie!'),
    ],
    phrases: [
      p('Mi piace Roma!', 'Podoba mi się Rzym!'),
      p('Molto bene, grazie.', 'Bardzo dobrze, dziękuję.'),
      p('Che bello!', 'Jak fajnie!'),
      p('A presto!', 'Do zobaczenia!'),
      p('Buongiorno! Mi chiamo Anna.', 'Dzień dobry! Nazywam się Anna.'),
    ],
    miniDialog: [
      npc('d7-1', 'Ciao! Ti piace Roma?', 'Cześć! Podoba ci się Rzym?'),
      { id: 'd7-2', speaker: 'user', italian: 'Sì, mi piace molto!', polish: 'Tak, bardzo mi się podoba!' },
      npc('d7-3', 'Che bello!', 'Jak fajnie!'),
    ],
    practice: [
      ex('p7-1', 'multiple_choice', '„Mi piace" znaczy:', 'podoba mi się', { options: ['mam', 'jestem', 'podoba mi się', 'idę'] }),
      ex('p7-2', 'multiple_choice', 'Jak się przedstawisz?', 'Mi chiamo Anna.', { options: ['Buonanotte!', 'Mi chiamo Anna.', 'Va bene!', 'Grazie.'] }),
      ex('p7-3', 'multiple_choice', 'Jak zamówisz kawę?', 'Un caffè, per favore.', { options: ['Mi chiamo caffè.', 'Un caffè, per favore.', 'No, caffè.', 'Caffè, no.'] }),
      ex('p7-4', 'multiple_choice', 'Wieczorem witasz:', 'Buonasera!', { options: ['Buongiorno!', 'Buonasera!', 'Buonanotte!', 'Ciao!'] }),
      ex('p7-5', 'multiple_choice', 'Jak powiesz „dwie kawy"?', 'due caffè', { options: ['un caffè', 'due caffè', 'cinque caffè', 'tre caffè'] }),
      ex('p7-6', 'multiple_choice', 'Co odpowiesz na „Grazie"?', 'Prego.', { options: ['Sì.', 'Prego.', 'No.', 'Mi dispiace.'] }),
      ex('p7-7', 'translation', 'Cześć! Nazywam się Marco.', 'Ciao! Mi chiamo Marco.'),
      ex('p7-8', 'translation', 'Bardzo mi się podoba.', 'Mi piace molto.'),
      ex('p7-9', 'translation', 'Trzy kawy, proszę.', 'Tre caffè, per favore.'),
      ex('p7-10', 'fill_blank', '____ chiamo Anna.', 'Mi'),
      ex('p7-11', 'word_order', 'Ułóż: „Dzień dobry, nazywam się Anna."', 'Buongiorno, mi chiamo Anna', { words: ['Buongiorno,', 'mi', 'chiamo', 'Anna'] }),
      ex('p7-12', 'word_order', 'Ułóż: „Tak, kawę, proszę."', 'Sì, un caffè, per favore', { words: ['Sì,', 'un', 'caffè,', 'per', 'favore'] }),
      ex('p7-13', 'translation', 'Podoba mi się Rzym!', 'Mi piace Roma!'),
      ex('p7-14', 'fill_blank', 'Mi ____ molto Roma!', 'piace'),
      ex('p7-15', 'word_order', 'Ułóż: „OK! Do zobaczenia wkrótce!"', 'Va bene! A presto!', { words: ['Va', 'bene!', 'A', 'presto!'] }),
    ],
    finalConversation: conv('c-day7', 'Dzień w Rzymie', 'Wszystko z tygodnia w jednym dialogu.', '🏛️', 'journal', [
      npc('cd7-1', 'Buongiorno!', 'Dzień dobry!'),
      uOpts('cd7-2', 'Odpowiedz tak samo:', [
        { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: true },
        { italian: 'Buonanotte!', polish: 'Dobranoc!', correct: false },
        { italian: 'A presto!', polish: 'Do zobaczenia!', correct: false },
      ]),
      npc('cd7-3', 'Come ti chiami?', 'Jak masz na imię?'),
      uOpts('cd7-4', 'Przedstaw się:', [
        { italian: 'Mi chiamo Anna. E tu?', polish: 'Nazywam się Anna. A ty?', correct: true },
        { italian: 'Va bene.', polish: 'OK.', correct: false },
        { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
      ]),
      npc('cd7-5', 'Mi chiamo Luca, piacere! Un caffè?', 'Nazywam się Luca, miło mi! Kawę?'),
      uOpts('cd7-6', 'Powiedz „tak, dziękuję":', [
        { italian: 'Sì, grazie!', polish: 'Tak, dziękuję!', correct: true },
        { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
      ]),
      npc('cd7-7', 'A presto!', 'Do zobaczenia!'),
    ]),
    bonusConversations: [
      conv('c-day7b', 'W barze wieczorem', 'Wszystko razem — wieczorna scena.', '🌙', 'cafe', [
        npc('cd7b-1', 'Buonasera!', 'Dobry wieczór!'),
        uOpts('cd7b-2', 'Odpowiedz odpowiednio:', [
          { italian: 'Buonasera!', polish: 'Dobry wieczór!', correct: true },
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
          { italian: 'Grazie.', polish: 'Dziękuję.', correct: false },
        ]),
        npc('cd7b-3', 'Cosa prende?', 'Co pan/pani zamawia?'),
        uOpts('cd7b-4', 'Zamów dwie kawy:', [
          { italian: 'Due caffè, per favore.', polish: 'Dwie kawy, proszę.', correct: true },
          { italian: 'Sì, no.', polish: 'Tak, nie.', correct: false },
          { italian: 'Va bene.', polish: 'OK.', correct: false },
        ]),
        npc('cd7b-5', 'Sei euro.', 'Sześć euro.'),
        uOpts('cd7b-6', 'Powiedz „OK, dziękuję":', [
          { italian: 'Va bene, grazie!', polish: 'OK, dziękuję!', correct: true },
          { italian: 'Mi dispiace, no.', polish: 'Przykro mi, nie.', correct: false },
          { italian: 'Buongiorno.', polish: 'Dzień dobry.', correct: false },
        ]),
        npc('cd7b-7', 'Arrivederci!', 'Do widzenia!'),
        uOpts('cd7b-8', 'Pożegnaj się:', [
          { italian: 'Arrivederci, a presto!', polish: 'Do widzenia, do zobaczenia!', correct: true },
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
      ]),
      conv('c-day7c', 'Pełny dzień w Rzymie — recap', 'Od rana do wieczora w jednej rozmowie.', '🏛️', 'cafe', [
        npc('cd7c-1', 'Buongiorno! Un caffè?', 'Dzień dobry! Kawę?'),
        uOpts('cd7c-2', 'Zamów:', [
          { italian: 'Sì, un caffè, per favore.', polish: 'Tak, kawę, proszę.', correct: true },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd7c-3', 'Come ti chiami?', 'Jak masz na imię?'),
        uOpts('cd7c-4', 'Przedstaw się:', [
          { italian: 'Mi chiamo Anna. E tu?', polish: 'Nazywam się Anna. A ty?', correct: true },
          { italian: 'Va bene, grazie.', polish: 'OK, dziękuję.', correct: false },
          { italian: 'Scusi.', polish: 'Przepraszam.', correct: false },
        ]),
        npc('cd7c-5', 'Io mi chiamo Marco. Piacere!', 'Ja nazywam się Marco. Miło mi!'),
        uOpts('cd7c-6', 'Odpowiedz i podziękuj za kawę:', [
          { italian: 'Piacere! Grazie per il caffè.', polish: 'Miło mi! Dziękuję za kawę.', correct: true },
          { italian: 'No, arrivederci.', polish: 'Nie, do widzenia.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
      ]),
    ],
  },

  // ═══════════════════════════════════════════════════════
  // 🟡 TYDZIEŃ 2 — AMALFI / NAPOLI: JEDZENIE I PODRÓŻ
  // ═══════════════════════════════════════════════════════
  {
    day: 8, week: 2, city: 'Napoli',
    title: 'Al ristorante',
    goal: 'Zarezerwuję stolik i zamówię obiad',
    heroImage: 'menu', emoji: '🍝', estimatedMinutes: 12, xpReward: 25,
    grammarTip: '„Vorrei" (chciałbym) — najbardziej uprzejma forma zamówienia.',
    vocabulary: [
      v('w8-1', 'il menu', 'menu'),
      v('w8-2', 'il primo / il secondo', 'pierwsze / drugie danie'),
      v('w8-3', 'il dolce', 'deser'),
      v('w8-4', 'il conto', 'rachunek'),
      v('w8-5', 'prenotare', 'zarezerwować'),
      v('w8-6', 'consigliare', 'polecać'),
      v('w8-7', 'buonissimo', 'pyszny'),
    ],
    phrases: [
      p('Vorrei prenotare un tavolo per due.', 'Chciałbym zarezerwować stolik dla dwóch.'),
      p('Cosa mi consiglia?', 'Co pan/pani poleca?'),
      p('Vorrei la pasta alla carbonara.', 'Chciałbym carbonarę.'),
      p('Il conto, per favore.', 'Rachunek proszę.'),
      p('Era tutto buonissimo!', 'Wszystko było pyszne!'),
    ],
    miniDialog: [
      npc('d8-1', 'Buonasera, cosa desidera ordinare?', 'Dobry wieczór, co pan/pani zamawia?'),
      { id: 'd8-2', speaker: 'user', italian: 'Vorrei la carbonara, per favore.', polish: 'Poproszę carbonarę.' },
      npc('d8-3', 'Ottima scelta!', 'Świetny wybór!'),
    ],
    practice: [
      ex('p8-1', 'multiple_choice', '„Il conto" to:', 'rachunek', { options: ['talerz', 'rachunek', 'menu', 'kelner'] }),
      ex('p8-2', 'translation', 'Co pan poleca?', 'Cosa mi consiglia?'),
      ex('p8-3', 'word_order', 'Ułóż: „Chciałabym zarezerwować stolik dla dwóch."', 'Vorrei prenotare un tavolo per due', { words: ['Vorrei', 'prenotare', 'un', 'tavolo', 'per', 'due'] }),
      ex('p8-4', 'multiple_choice', '„Il dolce" to:', 'deser', { options: ['pierwsze danie', 'deser', 'rachunek', 'menu'] }),
      ex('p8-5', 'translation', 'Pyszny!', 'Buonissimo!'),
      ex('p8-6', 'fill_blank', 'Il ____, per favore. (rachunek)', 'conto'),
    ],
    finalConversation: conv('c-day8', 'Kolacja w Trattorii', 'Pierwsza prawdziwa kolacja w Neapolu.', '🍝', 'menu', [
      npc('cd8-1', 'Buonasera! Per due persone?', 'Dobry wieczór! Dla dwóch osób?'),
      uOpts('cd8-2', 'Potwierdź:', [
        { italian: 'Sì, abbiamo una prenotazione.', polish: 'Tak, mamy rezerwację.', correct: true },
        { italian: 'Sono stanco.', polish: 'Jestem zmęczony.', correct: false },
        { italian: 'Mi chiamo Anna.', polish: 'Nazywam się Anna.', correct: false },
      ]),
      npc('cd8-3', 'Perfetto, prego. Cosa volete ordinare?', 'Świetnie, zapraszam. Co zamawiacie?'),
      uType('cd8-4', 'Zamów pizzę margheritę i wodę:', 'Vorrei una pizza margherita e un\'acqua.'),
      npc('cd8-5', 'Ottimo! E come dolce?', 'Świetnie! A na deser?'),
      uOpts('cd8-6', 'Wybierz tiramisu:', [
        { italian: 'Un tiramisù, per favore.', polish: 'Tiramisu, proszę.', correct: true },
        { italian: 'Niente, grazie.', polish: 'Nic, dziękuję.', correct: false },
        { italian: 'Sono pieno.', polish: 'Jestem najedzony.', correct: false },
      ]),
      npc('cd8-7', 'Arriva subito. Buon appetito!', 'Już przynoszę. Smacznego!'),
    ]),
    bonusConversations: [
      conv('c-day8b', 'Pytanie o menu', 'Nie wiesz co zamówić — pytasz o radę.', '🍝', 'menu', [
        npc('cd8b-1', 'Buonasera! Ha scelto?', 'Dobry wieczór! Wybrał pan/pani już?'),
        uOpts('cd8b-2', 'Zapytaj co polecają:', [
          { italian: 'Cosa mi consiglia?', polish: 'Co pan/pani poleca?', correct: true },
          { italian: 'Il conto, per favore.', polish: 'Rachunek, proszę.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd8b-3', 'La pasta al pomodoro è ottima!', 'Pasta al pomodoro jest świetna!'),
        uOpts('cd8b-4', 'Zamów to:', [
          { italian: 'Vorrei la pasta al pomodoro, grazie.', polish: 'Chciałbym makaron z pomidorami, dziękuję.', correct: true },
          { italian: 'No, mi dispiace.', polish: 'Nie, przykro mi.', correct: false },
          { italian: 'Buonissimo, ciao.', polish: 'Pyszne, pa.', correct: false },
        ]),
        npc('cd8b-5', 'Ottima scelta!', 'Świetny wybór!'),
      ]),
      conv('c-day8c', 'Płatność w restauracji', 'Koniec kolacji — czas zapłacić.', '💳', 'menu', [
        npc('cd8c-1', 'Tutto bene?', 'Wszystko dobrze?'),
        uOpts('cd8c-2', 'Powiedz że było pyszne:', [
          { italian: 'Era tutto buonissimo!', polish: 'Wszystko było pyszne!', correct: true },
          { italian: 'Non mi piace.', polish: 'Nie lubię.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd8c-3', 'Grazie mille!', 'Wielkie dzięki!'),
        uOpts('cd8c-4', 'Poproś o rachunek:', [
          { italian: 'Il conto, per favore.', polish: 'Rachunek, proszę.', correct: true },
          { italian: 'Vorrei il menù.', polish: 'Chciałbym menu.', correct: false },
          { italian: 'Buonasera.', polish: 'Dobry wieczór.', correct: false },
        ]),
        npc('cd8c-5', 'Subito!', 'Już!'),
      ]),
    ],
  },

  {
    day: 9, week: 2, city: 'Napoli',
    title: 'Mi piace, non mi piace',
    goal: 'Powiem co lubię, a czego nie',
    emoji: '❤️', estimatedMinutes: 10, xpReward: 22,
    grammarTip: '„Mi piace + l.poj." vs „Mi piacciono + l.mn."',
    vocabulary: [
      v('w9-1', 'mi piace', 'lubię (l.poj.)'),
      v('w9-2', 'mi piacciono', 'lubię (l.mn.)'),
      v('w9-3', 'non mi piace', 'nie lubię'),
      v('w9-4', 'adoro', 'uwielbiam'),
      v('w9-5', 'detesto', 'nie znoszę'),
      v('w9-6', 'preferisco', 'wolę'),
    ],
    phrases: [
      p('Mi piace la pizza.', 'Lubię pizzę.'),
      p('Mi piacciono gli spaghetti.', 'Lubię spaghetti.'),
      p('Adoro il gelato!', 'Uwielbiam lody!'),
      p('Preferisco il caffè al tè.', 'Wolę kawę od herbaty.'),
      p('Non mi piace il pesce.', 'Nie lubię ryby.'),
    ],
    miniDialog: [
      npc('d9-1', 'Ti piace la pasta?', 'Lubisz makaron?'),
      { id: 'd9-2', speaker: 'user', italian: 'Adoro la pasta!', polish: 'Uwielbiam makaron!' },
    ],
    practice: [
      ex('p9-1', 'fill_blank', 'Mi ____ gli spaghetti.', 'piacciono'),
      ex('p9-2', 'translation', 'Nie lubię ryby.', 'Non mi piace il pesce.'),
      ex('p9-3', 'multiple_choice', 'Wolę pizzę. =', 'Preferisco la pizza.', { options: ['Mi piace pizza.', 'Preferisco la pizza.', 'Adoro pizza.', 'Voglio pizza.'] }),
      ex('p9-4', 'multiple_choice', '„Adoro" znaczy:', 'uwielbiam', { options: ['lubię', 'uwielbiam', 'nie lubię', 'wolę'] }),
      ex('p9-5', 'translation', 'Wolę kawę od herbaty.', 'Preferisco il caffè al tè.'),
      ex('p9-6', 'fill_blank', 'Non mi ____ il pesce. (nie lubię)', 'piace'),
    ],
    finalConversation: conv('c-day9', 'Co zjemy?', 'Wybieracie restaurację z włoskim znajomym.', '🍕', undefined, [
      npc('cd9-1', 'Allora, cosa ti piace mangiare?', 'No to co lubisz jeść?'),
      uType('cd9-2', 'Powiedz że uwielbiasz pizzę:', 'Adoro la pizza!'),
      npc('cd9-3', 'A me piacciono di più gli spaghetti. E il pesce?', 'Ja wolę spaghetti. A ryba?'),
      uOpts('cd9-4', 'Powiedz że nie lubisz:', [
        { italian: 'Non mi piace molto, preferisco la carne.', polish: 'Nie bardzo, wolę mięso.', correct: true },
        { italian: 'Buonissimo!', polish: 'Pyszne!', correct: false },
        { italian: 'Va bene.', polish: 'Dobra.', correct: false },
      ]),
      npc('cd9-5', 'Allora pizza e basta! Andiamo!', 'No to pizza i koniec! Idziemy!'),
    ]),
    bonusConversations: [
      conv('c-day9b', 'Gelateria — smaki', 'Sprzedawca pyta o preferencje.', '🍦', undefined, [
        npc('cd9b-1', 'Ti piace il gelato?', 'Lubisz lody?'),
        uOpts('cd9b-2', 'Powiedz że uwielbiasz:', [
          { italian: 'Adoro il gelato!', polish: 'Uwielbiam lody!', correct: true },
          { italian: 'Non mi piace.', polish: 'Nie lubię.', correct: false },
          { italian: 'Preferisco il caffè.', polish: 'Wolę kawę.', correct: false },
        ]),
        npc('cd9b-3', 'Quale gusto preferisci?', 'Jaki smak wolisz?'),
        uOpts('cd9b-4', 'Powiedz że wolisz czekoladowy:', [
          { italian: 'Preferisco al cioccolato.', polish: 'Wolę czekoladowy.', correct: true },
          { italian: 'Mi piacciono i limoni.', polish: 'Lubię cytryny.', correct: false },
          { italian: 'Adoro il pesce.', polish: 'Uwielbiam ryby.', correct: false },
        ]),
        npc('cd9b-5', 'Ottima scelta!', 'Świetny wybór!'),
      ]),
      conv('c-day9c', 'Menu wegetariańskie', 'Pytasz czy jest opcja bez mięsa.', '🥗', undefined, [
        npc('cd9c-1', 'Cosa volete?', 'Co chcecie?'),
        uOpts('cd9c-2', 'Powiedz że nie lubisz mięsa:', [
          { italian: 'Non mi piace la carne.', polish: 'Nie lubię mięsa.', correct: true },
          { italian: 'Adoro il pollo.', polish: 'Uwielbiam kurczaka.', correct: false },
          { italian: 'Preferisco il conto.', polish: 'Wolę rachunek.', correct: false },
        ]),
        npc('cd9c-3', 'Va bene, abbiamo la pasta al pomodoro.', 'OK, mamy makaron z pomidorami.'),
        uOpts('cd9c-4', 'Zamów:', [
          { italian: 'Sì, vorrei la pasta, grazie.', polish: 'Tak, poproszę makaron, dziękuję.', correct: true },
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd9c-5', 'Subito!', 'Już!'),
      ]),
    ],
  },

  {
    day: 10, week: 2, city: 'Amalfi',
    title: 'In viaggio: taxi e Vespa',
    goal: 'Wezmę taksówkę i zapytam o cenę',
    heroImage: 'vespa', emoji: '🛵', estimatedMinutes: 11, xpReward: 25,
    grammarTip: '„Mi porta a..." = „Proszę zawieźć mnie do...". Bardzo grzeczne.',
    vocabulary: [
      v('w10-1', 'il taxi', 'taksówka'),
      v('w10-2', "l'autobus", 'autobus'),
      v('w10-3', 'la fermata', 'przystanek'),
      v('w10-4', "l'indirizzo", 'adres'),
      v('w10-5', 'quanto è?', 'ile to jest?'),
      v('w10-6', 'tenga il resto', 'reszty proszę nie wydawać'),
    ],
    phrases: [
      p('Mi porta in Via Roma, per favore?', 'Zawiezie mnie pan na Via Roma?'),
      p('Quanto è la corsa?', 'Ile kosztuje kurs?'),
      p("Ho fretta, può andare più veloce?", 'Spieszę się, może pan szybciej?'),
      p('Si fermi qui, grazie.', 'Proszę się tutaj zatrzymać.'),
      p("Tenga il resto.", 'Reszty nie trzeba.'),
    ],
    miniDialog: [
      npc('d10-1', 'Buongiorno, dove va?', 'Dzień dobry, dokąd?'),
      { id: 'd10-2', speaker: 'user', italian: "All'hotel Palazzo, per favore.", polish: 'Do hotelu Palazzo, proszę.' },
      npc('d10-3', 'Sono quindici euro.', 'Piętnaście euro.'),
    ],
    practice: [
      ex('p10-1', 'translation', 'Ile kosztuje kurs?', 'Quanto è la corsa?'),
      ex('p10-2', 'fill_blank', 'Mi ____ in Via Roma. (zawiezie pan)', 'porta'),
      ex('p10-3', 'multiple_choice', '„Tenga il resto" znaczy:', 'reszty nie trzeba', { options: ['proszę szybciej', 'reszty nie trzeba', 'proszę paragon', 'do zobaczenia'] }),
      ex('p10-4', 'multiple_choice', '„La fermata" to:', 'przystanek', { options: ['taksówka', 'przystanek', 'autobus', 'adres'] }),
      ex('p10-5', 'translation', 'Proszę się tutaj zatrzymać.', 'Si fermi qui, grazie.'),
      ex('p10-6', 'fill_blank', 'Tenga il ____. (reszty nie trzeba)', 'resto'),
    ],
    finalConversation: conv('c-day10', 'Taxi z lotniska', 'Wylądowałeś w Neapolu.', '🛵', 'vespa', [
      npc('cd10-1', 'Buonasera, dove va?', 'Dobry wieczór, dokąd?'),
      uType('cd10-2', 'Powiedz adres: Via Toledo 25:', 'Via Toledo venticinque, per favore.'),
      npc('cd10-3', 'Bene. È in centro, venti minuti.', 'Dobrze. W centrum, 20 minut.'),
      uOpts('cd10-4', 'Zapytaj o cenę:', [
        { italian: 'Quanto è la corsa?', polish: 'Ile kosztuje kurs?', correct: true },
        { italian: 'Mi piace!', polish: 'Podoba mi się!', correct: false },
        { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
      ]),
      npc('cd10-5', 'Sono venticinque euro.', 'Dwadzieścia pięć euro.'),
      uOpts('cd10-6', 'Powiedz „dobra, dziękuję, reszty nie trzeba":', [
        { italian: 'Va bene, grazie, tenga il resto.', polish: 'Dobra, dziękuję, reszty nie trzeba.', correct: true },
        { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        { italian: 'Forse domani.', polish: 'Może jutro.', correct: false },
      ]),
    ]),
    bonusConversations: [
      conv('c-day10b', 'Autobus do centrum', 'Kupujesz bilet i pytasz o przystanek.', '🚌', undefined, [
        npc('cd10b-1', 'Buongiorno! Dove va?', 'Dzień dobry! Dokąd?'),
        uOpts('cd10b-2', 'Powiedz że do centrum:', [
          { italian: 'In centro, per favore.', polish: 'Do centrum, proszę.', correct: true },
          { italian: 'Al mare.', polish: 'Na morze.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd10b-3', 'Quanto è la corsa?', 'Ile kosztuje kurs?'),
        uOpts('cd10b-4', 'To było pytanie klienta — odpowiedz: „muszę zapłacić — ile?"', [
          { italian: 'Quanto è?', polish: 'Ile to jest?', correct: true },
          { italian: 'Tenga il resto.', polish: 'Reszty nie trzeba.', correct: false },
          { italian: 'Arrivederci.', polish: 'Do widzenia.', correct: false },
        ]),
        npc('cd10b-5', 'Due euro.', 'Dwa euro.'),
        uOpts('cd10b-6', 'Zapłać i powiedz reszty nie trzeba:', [
          { italian: 'Grazie, tenga il resto.', polish: 'Dziękuję, reszty nie trzeba.', correct: true },
          { italian: 'No, ciao.', polish: 'Nie, pa.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
      ]),
      conv('c-day10c', 'Vespa trip', 'Wynajmujesz Vespę i pytasz o cenę.', '🛵', 'vespa', [
        npc('cd10c-1', 'Buongiorno! Vuole noleggiare una Vespa?', 'Dzień dobry! Chce pan wynająć Vespę?'),
        uOpts('cd10c-2', 'Potwierdź:', [
          { italian: 'Sì, per favore. Quanto è?', polish: 'Tak, proszę. Ile kosztuje?', correct: true },
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd10c-3', 'Trenta euro al giorno.', 'Trzydzieści euro za dzień.'),
        uOpts('cd10c-4', 'Powiedz OK i weź:', [
          { italian: 'Va bene, la prendo!', polish: 'OK, wezmę ją!', correct: true },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
      ]),
    ],
  },

  {
    day: 11, week: 2, city: 'Amalfi',
    title: 'Al mare',
    goal: 'Pogadam o pogodzie i wynajmę leżak',
    emoji: '🏖️', estimatedMinutes: 10, xpReward: 22,
    grammarTip: '„Fa caldo" = jest gorąco. „Fa freddo" = jest zimno. Czasownik „fa".',
    vocabulary: [
      v('w11-1', 'il mare', 'morze'),
      v('w11-2', 'la spiaggia', 'plaża'),
      v('w11-3', 'il lettino', 'leżak'),
      v('w11-4', "l'ombrellone", 'parasol plażowy'),
      v('w11-5', 'caldo / freddo', 'gorąco / zimno'),
      v('w11-6', 'che caldo!', 'ale gorąco!'),
    ],
    phrases: [
      p('Che caldo oggi!', 'Ale dziś gorąco!'),
      p('Vorrei un lettino e un ombrellone.', 'Chciałabym leżak i parasol.'),
      p('Per quante ore?', 'Na ile godzin?'),
      p('Per tutto il giorno.', 'Na cały dzień.'),
      p('Il mare è bellissimo!', 'Morze jest przepiękne!'),
    ],
    miniDialog: [
      npc('d11-1', 'Che giornata stupenda!', 'Co za cudowny dzień!'),
      { id: 'd11-2', speaker: 'user', italian: 'Sì, e che caldo!', polish: 'Tak, i ale gorąco!' },
    ],
    practice: [
      ex('p11-1', 'translation', 'Ale dziś gorąco!', 'Che caldo oggi!'),
      ex('p11-2', 'fill_blank', '____ un ombrellone, per favore. (chciałbym)', 'Vorrei'),
      ex('p11-3', 'multiple_choice', '„Per tutto il giorno" =', 'na cały dzień', { options: ['na chwilę', 'na cały dzień', 'na rano', 'na zawsze'] }),
      ex('p11-4', 'multiple_choice', '„La spiaggia" to:', 'plaża', { options: ['morze', 'plaża', 'leżak', 'parasol'] }),
      ex('p11-5', 'translation', 'Na ile godzin?', 'Per quante ore?'),
      ex('p11-6', 'fill_blank', 'Il mare è ____! (przepiękne)', 'bellissimo'),
    ],
    finalConversation: conv('c-day11', 'Leżak na plaży', 'Pierwszy dzień nad Morzem Tyrreńskim.', '🏖️', undefined, [
      npc('cd11-1', 'Buongiorno! Quanti lettini?', 'Dzień dobry! Ile leżaków?'),
      uOpts('cd11-2', 'Poproś o dwa:', [
        { italian: 'Due lettini e un ombrellone, per favore.', polish: 'Dwa leżaki i parasol, proszę.', correct: true },
        { italian: 'Mi piace il mare.', polish: 'Lubię morze.', correct: false },
        { italian: 'Sono stanca.', polish: 'Jestem zmęczona.', correct: false },
      ]),
      npc('cd11-3', 'Per quante ore?', 'Na ile godzin?'),
      uType('cd11-4', 'Powiedz „Na cały dzień":', 'Per tutto il giorno.'),
      npc('cd11-5', 'Trenta euro. Buona giornata al mare!', 'Trzydzieści euro. Miłego dnia na plaży!'),
    ]),
    bonusConversations: [
      conv('c-day11b', 'Pogoda na plaży', 'Rozmawiasz z sąsiadem z leżaka.', '☀️', undefined, [
        npc('cd11b-1', 'Che caldo oggi!', 'Ale dziś gorąco!'),
        uOpts('cd11b-2', 'Potwierdź:', [
          { italian: 'Sì, che caldo! Il mare è bellissimo però.', polish: 'Tak, ale gorąco! Morze jest jednak przepiękne.', correct: true },
          { italian: 'No, ho freddo.', polish: 'Nie, jest mi zimno.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd11b-3', 'È la prima volta qui?', 'Pierwszy raz tu?'),
        uOpts('cd11b-4', 'Potwierdź:', [
          { italian: 'Sì, è la prima volta!', polish: 'Tak, pierwszy raz!', correct: true },
          { italian: 'No, mi dispiace.', polish: 'Nie, przykro mi.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd11b-5', 'Benvenuta! Buona giornata!', 'Witaj! Miłego dnia!'),
      ]),
      conv('c-day11c', 'Bar na plaży', 'Zamawiasz coś zimnego do picia.', '🥤', undefined, [
        npc('cd11c-1', 'Buongiorno! Cosa desidera?', 'Dzień dobry! Czego pan/pani sobie życzy?'),
        uOpts('cd11c-2', 'Zamów wodę:', [
          { italian: "Un'acqua, per favore. Fa molto caldo!", polish: 'Wodę, proszę. Jest bardzo gorąco!', correct: true },
          { italian: 'Un ombrellone.', polish: 'Parasol.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd11c-3', 'Certo! Con ghiaccio?', 'Oczywiście! Z lodem?'),
        uOpts('cd11c-4', 'Potwierdź:', [
          { italian: 'Sì, grazie!', polish: 'Tak, dziękuję!', correct: true },
          { italian: 'No, ciao.', polish: 'Nie, pa.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd11c-5', 'Prego! Buona giornata!', 'Proszę! Miłego dnia!'),
      ]),
    ],
  },

  {
    day: 12, week: 2, city: 'Amalfi',
    title: 'Acquistare un gelato',
    goal: 'Kupię lody — różne smaki, kubek czy waflowy rożek',
    emoji: '🍦', estimatedMinutes: 9, xpReward: 20,
    grammarTip: '„Al cioccolato" = czekoladowy. „Alla fragola" = truskawkowy.',
    vocabulary: [
      v('w12-1', 'il gelato', 'lody'),
      v('w12-2', 'il cono / la coppetta', 'rożek / kubek'),
      v('w12-3', 'il gusto', 'smak'),
      v('w12-4', 'al cioccolato', 'czekoladowy'),
      v('w12-5', 'alla fragola', 'truskawkowy'),
      v('w12-6', 'al pistacchio', 'pistacjowy'),
      v('w12-7', 'la panna', 'bita śmietana'),
    ],
    phrases: [
      p('Un gelato, per favore.', 'Lody proszę.'),
      p('Cono o coppetta?', 'Rożek czy kubek?'),
      p('Due gusti: cioccolato e fragola.', 'Dwa smaki: czekoladowy i truskawkowy.'),
      p('Con la panna, grazie.', 'Z bitą śmietaną, dziękuję.'),
      p('Quanto costa?', 'Ile kosztuje?'),
    ],
    miniDialog: [
      npc('d12-1', 'Quale gusto?', 'Jaki smak?'),
      { id: 'd12-2', speaker: 'user', italian: 'Pistacchio e cioccolato.', polish: 'Pistacjowy i czekoladowy.' },
    ],
    practice: [
      ex('p12-1', 'multiple_choice', '„Alla fragola" znaczy:', 'truskawkowy', { options: ['cytrynowy', 'truskawkowy', 'kawowy', 'pistacjowy'] }),
      ex('p12-2', 'translation', 'Lody w rożku, dwa smaki.', 'Un gelato in cono, due gusti.'),
      ex('p12-3', 'multiple_choice', '„Al pistacchio" =', 'pistacjowy', { options: ['czekoladowy', 'truskawkowy', 'pistacjowy', 'cytrynowy'] }),
      ex('p12-4', 'translation', 'Z bitą śmietaną.', 'Con la panna.'),
      ex('p12-5', 'fill_blank', 'Cono o ____? (kubek)', 'coppetta'),
    ],
    finalConversation: conv('c-day12', 'Gelateria w Positano', 'Słoneczne popołudnie i kolejka do lodów.', '🍦', undefined, [
      npc('cd12-1', 'Buongiorno! Cosa Le servo?', 'Dzień dobry! Co podać?'),
      uOpts('cd12-2', 'Zamów lody w rożku:', [
        { italian: 'Un gelato in cono, per favore.', polish: 'Lody w rożku, proszę.', correct: true },
        { italian: 'Una pizza.', polish: 'Pizza.', correct: false },
        { italian: 'Un caffè.', polish: 'Kawa.', correct: false },
      ]),
      npc('cd12-3', 'Quali gusti?', 'Jakie smaki?'),
      uType('cd12-4', 'Wybierz pistacjowy i czekoladowy:', 'Pistacchio e cioccolato.'),
      npc('cd12-5', 'Con la panna?', 'Z bitą śmietaną?'),
      uOpts('cd12-6', 'Tak proszę:', [
        { italian: 'Sì, grazie!', polish: 'Tak, dziękuję!', correct: true },
        { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: true },
        { italian: 'Buongiorno.', polish: 'Dzień dobry.', correct: false },
      ]),
      npc('cd12-7', 'Ecco a Lei. Quattro euro.', 'Proszę bardzo. Cztery euro.'),
    ]),
    bonusConversations: [
      conv('c-day12b', 'Smak dnia', 'Pytasz co jest dzisiaj w ofercie.', '🍦', undefined, [
        npc('cd12b-1', 'Buongiorno! Quali gusti abbiamo oggi?', 'Dzień dobry! Jakie smaki mamy dziś?'),
        uOpts('cd12b-2', 'Zapytaj o dostępność pistacjowego:', [
          { italian: 'C\'è il pistacchio?', polish: 'Czy jest pistacjowy?', correct: true },
          { italian: 'Vorrei un caffè.', polish: 'Chciałbym kawę.', correct: false },
          { italian: 'Il conto, per favore.', polish: 'Rachunek, proszę.', correct: false },
        ]),
        npc('cd12b-3', 'Sì, e anche fragola e cioccolato.', 'Tak, i też truskawkowy i czekoladowy.'),
        uOpts('cd12b-4', 'Zamów pistacjowy w rożku:', [
          { italian: 'Un cono al pistacchio, per favore.', polish: 'Rożek pistacjowy, proszę.', correct: true },
          { italian: 'Una coppetta alla fragola.', polish: 'Kubeczek truskawkowy.', correct: false },
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
        ]),
        npc('cd12b-5', 'Eccolo! Due euro.', 'Proszę! Dwa euro.'),
      ]),
      conv('c-day12c', 'Z bitą śmietaną', 'Zamawiasz bardziej szczegółowo.', '🍨', undefined, [
        npc('cd12c-1', 'Cosa Le posso offrire?', 'Co mogę panu/pani zaproponować?'),
        uOpts('cd12c-2', 'Zamów kubek z dwoma smakami:', [
          { italian: 'Una coppetta, due gusti: cioccolato e fragola.', polish: 'Kubek, dwa smaki: czekoladowy i truskawkowy.', correct: true },
          { italian: 'Un caffè, prego.', polish: 'Kawę, proszę.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd12c-3', 'Con la panna?', 'Z bitą śmietaną?'),
        uOpts('cd12c-4', 'Powiedz tak, proszę:', [
          { italian: 'Sì, con la panna, grazie!', polish: 'Tak, z bitą śmietaną, dziękuję!', correct: true },
          { italian: 'No, mi dispiace.', polish: 'Nie, przykro mi.', correct: false },
          { italian: 'Vorrei acqua.', polish: 'Chciałbym wodę.', correct: false },
        ]),
        npc('cd12c-5', 'Prego! Buona giornata!', 'Proszę! Miłego dnia!'),
      ]),
    ],
  },

  {
    day: 13, week: 2, city: 'Napoli',
    title: 'Posso, voglio, devo',
    goal: 'Powiem co mogę, chcę, muszę',
    emoji: '🎯', estimatedMinutes: 12, xpReward: 25,
    grammarTip: 'Po „posso/voglio/devo" idzie czasownik w bezokoliczniku (np. mangiare).',
    vocabulary: [
      v('w13-1', 'posso', 'mogę'),
      v('w13-2', 'voglio', 'chcę'),
      v('w13-3', 'devo', 'muszę'),
      v('w13-4', 'andare', 'iść / jechać'),
      v('w13-5', 'mangiare', 'jeść'),
      v('w13-6', 'dormire', 'spać'),
    ],
    phrases: [
      p('Posso entrare?', 'Mogę wejść?'),
      p('Voglio andare a casa.', 'Chcę iść do domu.'),
      p('Devo lavorare.', 'Muszę pracować.'),
      p('Posso pagare con la carta?', 'Mogę zapłacić kartą?'),
      p('Vuoi un caffè?', 'Chcesz kawę?'),
    ],
    miniDialog: [
      npc('d13-1', 'Vuoi venire al cinema?', 'Chcesz iść do kina?'),
      { id: 'd13-2', speaker: 'user', italian: 'Mi piacerebbe, ma devo lavorare.', polish: 'Chętnie, ale muszę pracować.' },
    ],
    practice: [
      ex('p13-1', 'fill_blank', '____ andare a casa. (muszę)', 'Devo'),
      ex('p13-2', 'translation', 'Mogę wejść?', 'Posso entrare?'),
      ex('p13-3', 'word_order', 'Ułóż: „Chcę zamówić pizzę."', 'Voglio ordinare una pizza', { words: ['Voglio', 'ordinare', 'una', 'pizza'] }),
      ex('p13-4', 'multiple_choice', '„Voglio" znaczy:', 'chcę', { options: ['mogę', 'chcę', 'muszę', 'lubię'] }),
      ex('p13-5', 'translation', 'Chcę iść do domu.', 'Voglio andare a casa.'),
      ex('p13-6', 'fill_blank', '____ pagare con la carta? (mogę)', 'Posso'),
    ],
    finalConversation: conv('c-day13', 'Plany na wieczór', 'Włoski znajomy zaprasza Cię gdzieś.', '🎬', undefined, [
      npc('cd13-1', 'Vuoi venire al concerto stasera?', 'Chcesz iść na koncert wieczorem?'),
      uOpts('cd13-2', 'Powiedz że musisz wcześniej spać:', [
        { italian: 'Mi piacerebbe ma devo dormire presto.', polish: 'Chętnie, ale muszę wcześnie spać.', correct: true },
        { italian: 'Sono italiana.', polish: 'Jestem Włoszką.', correct: false },
        { italian: 'Buon viaggio.', polish: 'Dobrej podróży.', correct: false },
      ]),
      npc('cd13-3', 'Peccato! Domani allora?', 'Szkoda! No to jutro?'),
      uType('cd13-4', 'Powiedz „Tak, jutro mogę":', 'Sì, domani posso.'),
    ]),
    bonusConversations: [
      conv('c-day13b', 'Mogę zapłacić kartą?', 'W restauracji pytasz o metodę płatności.', '💳', 'menu', [
        npc('cd13b-1', 'Tutto bene?', 'Wszystko OK?'),
        uOpts('cd13b-2', 'Zapytaj czy możesz zapłacić kartą:', [
          { italian: 'Posso pagare con la carta?', polish: 'Mogę zapłacić kartą?', correct: true },
          { italian: 'Voglio dormire.', polish: 'Chcę spać.', correct: false },
          { italian: 'Devo andare.', polish: 'Muszę iść.', correct: false },
        ]),
        npc('cd13b-3', 'Certo, nessun problema.', 'Oczywiście, żaden problem.'),
        uOpts('cd13b-4', 'Podziękuj:', [
          { italian: 'Grazie mille!', polish: 'Wielkie dzięki!', correct: true },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
      ]),
      conv('c-day13c', 'Plany na wakacje', 'Rozmawiasz co chcesz robić.', '🌊', 'vespa', [
        npc('cd13c-1', 'Cosa vuoi fare domani?', 'Co chcesz jutro robić?'),
        uOpts('cd13c-2', 'Powiedz że chcesz iść na plażę:', [
          { italian: 'Voglio andare alla spiaggia.', polish: 'Chcę iść na plażę.', correct: true },
          { italian: 'Devo dormire.', polish: 'Muszę spać.', correct: false },
          { italian: 'Posso mangiare.', polish: 'Mogę jeść.', correct: false },
        ]),
        npc('cd13c-3', 'E io devo lavorare. Peccato!', 'A ja muszę pracować. Szkoda!'),
        uOpts('cd13c-4', 'Wyraź współczucie:', [
          { italian: 'Mi dispiace, ma domani puoi venire?', polish: 'Przykro mi, ale jutro możesz przyjść?', correct: true },
          { italian: 'Va bene!', polish: 'OK!', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd13c-5', 'Sì, domani posso!', 'Tak, jutro mogę!'),
      ]),
    ],
  },

  {
    day: 14, week: 2, city: 'Amalfi',
    title: 'Recap: Costiera',
    goal: 'Zamówię obiad, weź taksówkę i pogadam o pogodzie — wszystko ciągiem',
    emoji: '🌊', estimatedMinutes: 12, xpReward: 35,
    grammarTip: 'Drugi tydzień zaliczony! Czas to spiąć w realny dzień nad Amalfi.',
    vocabulary: [
      v('w14-1', 'tutto bene!', 'wszystko dobrze!'),
      v('w14-2', 'incredibile!', 'niesamowite!'),
      v('w14-3', 'mamma mia!', 'rany!'),
    ],
    phrases: [
      p('Tutto bene, grazie!', 'Wszystko dobrze, dziękuję!'),
      p('Mamma mia, che vista!', 'Rany, co za widok!'),
    ],
    miniDialog: [
      npc('d14-1', 'Come va la vacanza?', 'Jak tam wakacje?'),
      { id: 'd14-2', speaker: 'user', italian: 'Incredibile! Mi piace tutto.', polish: 'Niesamowicie! Lubię wszystko.' },
    ],
    practice: [
      ex('p14-1', 'translation', 'Reszty nie trzeba.', 'Tenga il resto.'),
      ex('p14-2', 'translation', 'Chciałbym pizzę i wodę.', "Vorrei una pizza e un'acqua."),
      ex('p14-3', 'translation', 'Co pani poleca?', 'Cosa mi consiglia?'),
      ex('p14-4', 'multiple_choice', '„Incredibile!" znaczy:', 'niesamowite', { options: ['OK', 'niesamowite', 'dziękuję', 'cześć'] }),
      ex('p14-5', 'translation', 'Wszystko dobrze, dziękuję!', 'Tutto bene, grazie!'),
      ex('p14-6', 'fill_blank', 'Mamma ____, che vista! (rany)', 'mia'),
    ],
    finalConversation: conv('c-day14', 'Dzień w Positano', 'Taxi → leżak → kolacja.', '🌊', 'vespa', [
      npc('cd14-1', 'Buongiorno, dove va?', 'Dzień dobry, dokąd pani?'),
      uType('cd14-2', 'Na plażę Positano, proszę:', 'Alla spiaggia di Positano, per favore.'),
      npc('cd14-3', 'Ottimo. Dieci minuti.', 'Dobra. Dziesięć minut.'),
      uOpts('cd14-4', 'Pochwal widok:', [
        { italian: 'Mamma mia, che vista!', polish: 'Rany, co za widok!', correct: true },
        { italian: 'Ho freddo.', polish: 'Jest mi zimno.', correct: false },
        { italian: 'Vado a casa.', polish: 'Idę do domu.', correct: false },
      ]),
      npc('cd14-5', 'Eh sì, è bellissimo qui!', 'No tak, tutaj jest pięknie!'),
    ]),
    bonusConversations: [
      conv('c-day14b', 'Ostatnie lody w Amalfi', 'Przed wyjazdem — chwila przyjemności.', '🍦', undefined, [
        npc('cd14b-1', 'Buongiorno! Tutto bene?', 'Dzień dobry! Wszystko dobrze?'),
        uOpts('cd14b-2', 'Powiedz że jest niesamowicie:', [
          { italian: 'Incredibile! Mi piace tutto!', polish: 'Niesamowicie! Lubię wszystko!', correct: true },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
          { italian: 'Devo dormire.', polish: 'Muszę spać.', correct: false },
        ]),
        npc('cd14b-3', 'Un gelato per la strada?', 'Lody na drogę?'),
        uOpts('cd14b-4', 'Zamów pistacjowe:', [
          { italian: 'Sì! Un gelato al pistacchio, per favore.', polish: 'Tak! Lody pistacjowe, proszę.', correct: true },
          { italian: 'No, arrivederci.', polish: 'Nie, do widzenia.', correct: false },
          { italian: 'Mamma mia!', polish: 'Rany!', correct: false },
        ]),
        npc('cd14b-5', 'Arrivederci! Torna presto!', 'Do widzenia! Wróć wkrótce!'),
      ]),
      conv('c-day14c', 'Kelner na tarasie', 'Ostatnia kolacja z widokiem na morze.', '🌊', 'vespa', [
        npc('cd14c-1', 'Buonasera! Cosa desidera?', 'Dobry wieczór! Czego sobie pan/pani życzy?'),
        uOpts('cd14c-2', 'Zamów wodę i makaron:', [
          { italian: "Un'acqua e la pasta, per favore.", polish: 'Wodę i makaron, proszę.', correct: true },
          { italian: 'Il conto, grazie.', polish: 'Rachunek, dziękuję.', correct: false },
          { italian: 'Mamma mia!', polish: 'Rany!', correct: false },
        ]),
        npc('cd14c-3', 'Bellissima serata stasera!', 'Cudowny wieczór dziś!'),
        uOpts('cd14c-4', 'Powiedz że to niesamowite:', [
          { italian: 'Mamma mia, che vista! Incredibile!', polish: 'Rany, co za widok! Niesamowite!', correct: true },
          { italian: 'Tutto bene, ho fame.', polish: 'Wszystko OK, jestem głodny.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd14c-5', 'Grazie! Buon appetito!', 'Dziękuję! Smacznego!'),
      ]),
    ],
  },

  // ═══════════════════════════════════════════════════════
  // 🟢 TYDZIEŃ 3 — FIRENZE: CODZIENNOŚĆ
  // ═══════════════════════════════════════════════════════
  {
    day: 15, week: 3, city: 'Firenze',
    title: 'Check-in in hotel',
    goal: 'Zameldowanie i pytania w recepcji',
    heroImage: 'hotel', emoji: '🏨', estimatedMinutes: 11, xpReward: 25,
    grammarTip: '„Ho una prenotazione a nome di..." — standardowa formuła w hotelu.',
    vocabulary: [
      v('w15-1', "l'hotel", 'hotel'),
      v('w15-2', 'la camera', 'pokój'),
      v('w15-3', 'la chiave', 'klucz'),
      v('w15-4', 'la colazione', 'śniadanie'),
      v('w15-5', "l'ascensore", 'winda'),
      v('w15-6', 'la prenotazione', 'rezerwacja'),
      v('w15-7', "il wi-fi", 'wi-fi'),
    ],
    phrases: [
      p('Ho una prenotazione a nome di Kowalski.', 'Mam rezerwację na nazwisko Kowalski.'),
      p('A che ora è la colazione?', 'O której śniadanie?'),
      p("Qual è la password del wi-fi?", 'Jakie jest hasło do wi-fi?'),
      p('Dov\'è l\'ascensore?', 'Gdzie jest winda?'),
      p('A che ora è il check-out?', 'O której jest wymeldowanie?'),
    ],
    miniDialog: [
      npc('d15-1', 'Buonasera, ha una prenotazione?', 'Dobry wieczór, ma pan rezerwację?'),
      { id: 'd15-2', speaker: 'user', italian: 'Sì, a nome Anna Nowak.', polish: 'Tak, na nazwisko Anna Nowak.' },
      npc('d15-3', 'Perfetto, camera diciassette. Ecco la chiave.', 'Świetnie, pokój 17. Oto klucz.'),
    ],
    practice: [
      ex('p15-1', 'translation', 'Jakie jest hasło do wi-fi?', "Qual è la password del wi-fi?"),
      ex('p15-2', 'fill_blank', 'A che ____ è la colazione?', 'ora'),
      ex('p15-3', 'multiple_choice', '„La chiave" to:', 'klucz', { options: ['łóżko', 'klucz', 'okno', 'drzwi'] }),
      ex('p15-4', 'multiple_choice', '„La colazione" to:', 'śniadanie', { options: ['kolacja', 'śniadanie', 'obiad', 'kawiarnia'] }),
      ex('p15-5', 'translation', 'Gdzie jest winda?', "Dov'è l'ascensore?"),
      ex('p15-6', 'fill_blank', 'Ho una ____ a nome Kowalski. (rezerwacja)', 'prenotazione'),
    ],
    finalConversation: conv('c-day15', 'Hotel Firenze', 'Recepcjonistka czeka z kluczem.', '🏨', 'hotel', [
      npc('cd15-1', 'Buonasera! Benvenuta all\'Hotel Firenze.', 'Dobry wieczór! Witamy w Hotel Firenze.'),
      uOpts('cd15-2', 'Powiedz o rezerwacji:', [
        { italian: 'Buonasera, ho una prenotazione a nome di Kowalski.', polish: 'Dobry wieczór, mam rezerwację na nazwisko Kowalski.', correct: true },
        { italian: 'Sono italiana.', polish: 'Jestem Włoszką.', correct: false },
        { italian: 'Vorrei un caffè.', polish: 'Chciałabym kawę.', correct: false },
      ]),
      npc('cd15-3', 'Perfetto. Camera diciassette, secondo piano.', 'Świetnie. Pokój 17, drugie piętro.'),
      uType('cd15-4', 'Zapytaj o godzinę śniadania:', 'A che ora è la colazione?'),
      npc('cd15-5', 'Dalle sette alle dieci. Buona permanenza!', 'Od 7 do 10. Miłego pobytu!'),
    ]),
    bonusConversations: [
      conv('c-day15b', 'Wi-fi w hotelu', 'Potrzebujesz hasła do internetu.', '📶', 'hotel', [
        npc('cd15b-1', 'Buongiorno! Ha bisogno di qualcosa?', 'Dzień dobry! Potrzebuje pan/pani czegoś?'),
        uOpts('cd15b-2', 'Zapytaj o hasło do wi-fi:', [
          { italian: "Qual è la password del wi-fi?", polish: 'Jakie jest hasło do wi-fi?', correct: true },
          { italian: "Dov'è l'ascensore?", polish: 'Gdzie jest winda?', correct: false },
          { italian: 'Il conto, per favore.', polish: 'Rachunek, proszę.', correct: false },
        ]),
        npc('cd15b-3', 'È "Firenze2024". Ecco!', 'To „Firenze2024". Proszę!'),
        uOpts('cd15b-4', 'Podziękuj:', [
          { italian: 'Grazie mille!', polish: 'Wielkie dzięki!', correct: true },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
      ]),
      conv('c-day15c', 'Wymeldowanie z hotelu', 'Czas wyjechać — check-out.', '🧳', 'hotel', [
        npc('cd15c-1', 'Buongiorno! A che ora è il check-out?', 'Dzień dobry! O której jest wymeldowanie?'),
        uOpts('cd15c-2', 'Powiedz że masz pytanie:', [
          { italian: 'A che ora è il check-out, per favore?', polish: 'O której jest wymeldowanie, proszę?', correct: true },
          { italian: 'Voglio dormire.', polish: 'Chcę spać.', correct: false },
          { italian: 'La colazione è buona.', polish: 'Śniadanie jest dobre.', correct: false },
        ]),
        npc('cd15c-3', 'Alle undici. Ha la chiave?', 'O jedenastej. Ma pan/pani klucz?'),
        uOpts('cd15c-4', 'Oddaj klucz i podziękuj:', [
          { italian: 'Sì, eccola. Grazie per tutto!', polish: 'Tak, proszę. Dziękuję za wszystko!', correct: true },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd15c-5', 'Prego! Arrivederci e buon viaggio!', 'Proszę! Do widzenia i dobrej podróży!'),
      ]),
    ],
  },

  {
    day: 16, week: 3, city: 'Firenze',
    title: 'Fare shopping',
    goal: 'Kupię ubranie — rozmiar, kolor, cena',
    emoji: '🛍️', estimatedMinutes: 11, xpReward: 22,
    grammarTip: '„Posso provarlo?" = „Mogę go przymierzyć?" („-lo" = jego)',
    vocabulary: [
      v('w16-1', 'la taglia', 'rozmiar'),
      v('w16-2', 'il colore', 'kolor'),
      v('w16-3', 'rosso / blu / nero', 'czerwony / niebieski / czarny'),
      v('w16-4', 'provare', 'przymierzyć'),
      v('w16-5', 'lo prendo', 'wezmę go'),
      v('w16-6', 'i saldi', 'wyprzedaż'),
    ],
    phrases: [
      p('Posso provarlo?', 'Mogę przymierzyć?'),
      p('Avete una taglia più grande?', 'Macie większy rozmiar?'),
      p('Quanto costa?', 'Ile kosztuje?'),
      p('Lo prendo, grazie.', 'Wezmę, dziękuję.'),
      p("È in saldo?", 'Jest na wyprzedaży?'),
    ],
    miniDialog: [
      npc('d16-1', 'Posso aiutarLa?', 'Mogę pomóc?'),
      { id: 'd16-2', speaker: 'user', italian: 'Sì, cerco una camicia rossa.', polish: 'Tak, szukam czerwonej koszuli.' },
    ],
    practice: [
      ex('p16-1', 'translation', 'Mogę przymierzyć?', 'Posso provarlo?'),
      ex('p16-2', 'fill_blank', 'Avete una ____ più grande? (rozmiar)', 'taglia'),
      ex('p16-3', 'multiple_choice', '„Nero" znaczy:', 'czarny', { options: ['biały', 'czarny', 'czerwony', 'niebieski'] }),
      ex('p16-4', 'multiple_choice', '„Rosso" to:', 'czerwony', { options: ['niebieski', 'czarny', 'czerwony', 'biały'] }),
      ex('p16-5', 'translation', 'Wezmę, dziękuję.', 'Lo prendo, grazie.'),
      ex('p16-6', 'fill_blank', '____ provarlo? (mogę przymierzyć)', 'Posso'),
    ],
    finalConversation: conv('c-day16', 'Butik na Via Tornabuoni', 'Florencja, szukasz czegoś eleganckiego.', '🛍️', undefined, [
      npc('cd16-1', 'Buongiorno, posso aiutarLa?', 'Dzień dobry, mogę pomóc?'),
      uOpts('cd16-2', 'Powiedz że szukasz koszuli:', [
        { italian: 'Sì, cerco una camicia bianca.', polish: 'Tak, szukam białej koszuli.', correct: true },
        { italian: 'Vado a casa.', polish: 'Idę do domu.', correct: false },
        { italian: 'Ho fame.', polish: 'Jestem głodny.', correct: false },
      ]),
      npc('cd16-3', 'Che taglia?', 'Jaki rozmiar?'),
      uType('cd16-4', 'Powiedz „M, proszę":', 'M, per favore.'),
      npc('cd16-5', 'Eccola. Vuole provarla?', 'Proszę. Chce pani przymierzyć?'),
      uOpts('cd16-6', 'Tak i zapytaj o cenę:', [
        { italian: 'Sì, grazie. Quanto costa?', polish: 'Tak, dziękuję. Ile kosztuje?', correct: true },
        { italian: 'Buon viaggio.', polish: 'Dobrej podróży.', correct: false },
        { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
      ]),
      npc('cd16-7', 'Quaranta euro, è in saldo!', 'Czterdzieści euro, jest na wyprzedaży!'),
    ]),
    bonusConversations: [
      conv('c-day16b', 'Inny rozmiar', 'Chcesz przymierzyć coś w innym rozmiarze.', '👗', undefined, [
        npc('cd16b-1', 'Come va la camicia?', 'Jak koszula?'),
        uOpts('cd16b-2', 'Poproś o większy rozmiar:', [
          { italian: 'Avete una taglia più grande?', polish: 'Macie większy rozmiar?', correct: true },
          { italian: 'Lo prendo, grazie.', polish: 'Wezmę, dziękuję.', correct: false },
          { italian: 'Non mi piace.', polish: 'Nie lubię.', correct: false },
        ]),
        npc('cd16b-3', 'Certo, eccola!', 'Oczywiście, proszę!'),
        uOpts('cd16b-4', 'Powiedz że jest świetna i weźmiesz:', [
          { italian: 'Perfetta! Lo prendo, grazie.', polish: 'Świetna! Wezmę, dziękuję.', correct: true },
          { italian: 'No, mi dispiace.', polish: 'Nie, przykro mi.', correct: false },
          { italian: 'È in saldo?', polish: 'Jest na wyprzedaży?', correct: false },
        ]),
        npc('cd16b-5', 'Ottimo! Prego!', 'Świetnie! Proszę!'),
      ]),
      conv('c-day16c', 'Wyprzedaż', 'Pytasz o zniżkę podczas saldi.', '🏷️', undefined, [
        npc('cd16c-1', 'Buongiorno! Posso aiutarLa?', 'Dzień dobry! Mogę pomóc?'),
        uOpts('cd16c-2', 'Zapytaj czy to jest na wyprzedaży:', [
          { italian: 'È in saldo?', polish: 'Jest na wyprzedaży?', correct: true },
          { italian: 'Avete il rosso?', polish: 'Macie czerwony?', correct: false },
          { italian: 'Posso pagare?', polish: 'Mogę zapłacić?', correct: false },
        ]),
        npc('cd16c-3', 'Sì! Sconto del trenta percento!', 'Tak! Trzydzieści procent zniżki!'),
        uOpts('cd16c-4', 'Powiedz że to cudownie i weźmiesz:', [
          { italian: 'Che bello! Lo prendo!', polish: 'Jak fajnie! Wezmę!', correct: true },
          { italian: 'Mi dispiace, no.', polish: 'Przykro mi, nie.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd16c-5', 'Perfetto! Grazie!', 'Świetnie! Dziękuję!'),
      ]),
    ],
  },

  {
    day: 17, week: 3, city: 'Firenze',
    title: 'Come stai? Davvero!',
    goal: 'Pogłębione „jak się masz" — nie tylko „bene"',
    emoji: '🌤️', estimatedMinutes: 10, xpReward: 22,
    grammarTip: '„Sto" = jestem (o samopoczuciu). „Sto bene/male/così così".',
    vocabulary: [
      v('w17-1', 'sto bene', 'jestem dobrze'),
      v('w17-2', 'sto male', 'jestem źle'),
      v('w17-3', 'così così', 'tak sobie'),
      v('w17-4', 'stanco morto', 'śmiertelnie zmęczony'),
      v('w17-5', 'di buon umore', 'w dobrym nastroju'),
      v('w17-6', 'preoccupato', 'zaniepokojony'),
    ],
    phrases: [
      p('Come stai oggi?', 'Jak się dziś masz?'),
      p('Sto benissimo!', 'Świetnie!'),
      p('Insomma, così così.', 'Eee, tak sobie.'),
      p('Sono stanco morto.', 'Padam z nóg.'),
      p('Tu come stai?', 'A ty jak?'),
    ],
    miniDialog: [
      npc('d17-1', 'Ciao! Come va?', 'Cześć! Jak leci?'),
      { id: 'd17-2', speaker: 'user', italian: 'Sto bene, e tu?', polish: 'Dobrze, a ty?' },
    ],
    practice: [
      ex('p17-1', 'multiple_choice', '„Così così" znaczy:', 'tak sobie', { options: ['świetnie', 'tak sobie', 'fatalnie', 'zaraz'] }),
      ex('p17-2', 'translation', 'Padam z nóg.', 'Sono stanco morto.'),
      ex('p17-3', 'fill_blank', 'Come ____ oggi? (masz się)', 'stai'),
      ex('p17-4', 'multiple_choice', '„Stanco morto" znaczy:', 'padam z nóg', { options: ['trochę zmęczony', 'padam z nóg', 'zły', 'szczęśliwy'] }),
      ex('p17-5', 'translation', 'Jak się dziś masz?', 'Come stai oggi?'),
      ex('p17-6', 'fill_blank', 'Sto ____, grazie. (dobrze)', 'bene'),
    ],
    finalConversation: conv('c-day17', 'Spotkanie kawiarniane', 'Wpadasz na koleżankę z hotelu.', '☕', 'cafe', [
      npc('cd17-1', 'Ehi! Come stai oggi?', 'Hej! Jak się dziś masz?'),
      uOpts('cd17-2', 'Powiedz że średnio:', [
        { italian: 'Così così, sono un po\' stanca.', polish: 'Tak sobie, jestem trochę zmęczona.', correct: true },
        { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        { italian: 'Mi chiamo Anna.', polish: 'Nazywam się Anna.', correct: false },
      ]),
      npc('cd17-3', 'Mi dispiace! Vuoi un caffè?', 'Przykro mi! Chcesz kawę?'),
      uType('cd17-4', 'Powiedz „Tak, chętnie!":', 'Sì, volentieri!'),
    ]),
    bonusConversations: [
      conv('c-day17b', 'Spotkanie z koleżanką', 'Pytasz jak ona się czuje.', '🌤️', 'cafe', [
        npc('cd17b-1', 'Ciao! Come va?', 'Cześć! Jak leci?'),
        uOpts('cd17b-2', 'Powiedz że świetnie:', [
          { italian: 'Sto benissimo, grazie! E tu?', polish: 'Świetnie, dziękuję! A ty?', correct: true },
          { italian: 'Sono stanca morta.', polish: 'Padam z nóg.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd17b-3', 'Così così, sono un po\' preoccupata.', 'Tak sobie, jestem trochę zaniepokojona.'),
        uOpts('cd17b-4', 'Wyraź troskę:', [
          { italian: 'Mi dispiace! Posso aiutarti?', polish: 'Przykro mi! Mogę ci pomóc?', correct: true },
          { italian: 'Va bene, arrivederci.', polish: 'OK, do widzenia.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd17b-5', 'Grazie, sei gentile!', 'Dziękuję, jesteś miła!'),
      ]),
      conv('c-day17c', 'Po trudnym dniu', 'Rozmawiasz z recepcjonistą w hotelu.', '😴', 'hotel', [
        npc('cd17c-1', 'Buonasera! Com\'è andata oggi?', 'Dobry wieczór! Jak dziś poszło?'),
        uOpts('cd17c-2', 'Powiedz że jesteś zmęczona:', [
          { italian: 'Sono stanca morta, ma è stato bellissimo!', polish: 'Padam z nóg, ale było pięknie!', correct: true },
          { italian: 'Sto benissimo, grazie.', polish: 'Świetnie, dziękuję.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd17c-3', 'Ha bisogno di qualcosa?', 'Potrzebuje pan/pani czegoś?'),
        uOpts('cd17c-4', 'Poproś o wodę do pokoju:', [
          { italian: "Un'acqua in camera, per favore.", polish: 'Wodę do pokoju, proszę.', correct: true },
          { italian: 'Il conto.', polish: 'Rachunek.', correct: false },
          { italian: 'La chiave.', polish: 'Klucz.', correct: false },
        ]),
        npc('cd17c-5', 'Subito! Buonanotte!', 'Już! Dobranoc!'),
      ]),
    ],
  },

  {
    day: 18, week: 3, city: 'Firenze',
    title: 'Ieri, oggi, domani',
    goal: 'Opowiem co robiłem wczoraj (passato prossimo)',
    emoji: '📅', estimatedMinutes: 13, xpReward: 28,
    grammarTip: 'Passato prossimo: „Ho mangiato", „Sono andato". Pomocnicze avere / essere.',
    vocabulary: [
      v('w18-1', 'ieri', 'wczoraj'),
      v('w18-2', 'oggi', 'dzisiaj'),
      v('w18-3', 'domani', 'jutro'),
      v('w18-4', 'ho mangiato', 'zjadłem'),
      v('w18-5', 'sono andato/-a', 'poszedłem/-łam'),
      v('w18-6', 'ho visto', 'zobaczyłem'),
    ],
    phrases: [
      p('Ieri ho mangiato la pizza.', 'Wczoraj zjadłem pizzę.'),
      p('Sono andata al museo.', 'Poszłam do muzeum.'),
      p('Ho visto un bel film.', 'Obejrzałem fajny film.'),
      p('Domani vado a Roma.', 'Jutro jadę do Rzymu.'),
      p('Cosa hai fatto ieri?', 'Co robiłeś wczoraj?'),
    ],
    miniDialog: [
      npc('d18-1', 'Cosa hai fatto ieri?', 'Co robiłeś wczoraj?'),
      { id: 'd18-2', speaker: 'user', italian: 'Sono andata agli Uffizi.', polish: 'Poszłam do Uffizi.' },
      npc('d18-3', 'Che bello! Ti è piaciuto?', 'Jak fajnie! Podobało ci się?'),
    ],
    practice: [
      ex('p18-1', 'multiple_choice', 'Maria ____ a casa (passato).', 'è andata', { options: ['ha andata', 'è andata', 'ha andato', 'è andato'], hint: 'andare → essere, Maria → kobieta' }),
      ex('p18-2', 'translation', 'Wczoraj zjadłem makaron.', 'Ieri ho mangiato la pasta.'),
      ex('p18-3', 'fill_blank', 'Ieri ____ visto un film. (zobaczyłem)', 'ho'),
      ex('p18-4', 'multiple_choice', '„Ieri" znaczy:', 'wczoraj', { options: ['jutro', 'dzisiaj', 'wczoraj', 'teraz'] }),
      ex('p18-5', 'translation', 'Co robiłeś wczoraj?', 'Cosa hai fatto ieri?'),
      ex('p18-6', 'fill_blank', 'Domani ____ a Roma. (jadę)', 'vado'),
    ],
    finalConversation: conv('c-day18', 'Jak minął dzień?', 'Włoska koleżanka pyta o twój dzień we Florencji.', '📅', undefined, [
      npc('cd18-1', 'Allora, cosa hai fatto oggi?', 'No to co robiłeś dzisiaj?'),
      uType('cd18-2', 'Powiedz że poszłaś do muzeum (al museo):', 'Sono andata al museo.'),
      npc('cd18-3', 'E ti è piaciuto?', 'I podobało ci się?'),
      uOpts('cd18-4', 'Tak, bardzo!:', [
        { italian: 'Sì, mi è piaciuto molto!', polish: 'Tak, bardzo mi się podobało!', correct: true },
        { italian: 'Sono stanco.', polish: 'Jestem zmęczony.', correct: false },
        { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
      ]),
      npc('cd18-5', 'Domani cosa fai?', 'A jutro co robisz?'),
      uType('cd18-6', 'Jutro idę na zakupy („vado a fare shopping"):', 'Domani vado a fare shopping.'),
    ]),
    bonusConversations: [
      conv('c-day18b', 'Rozmowa o weekendzie', 'Pytasz koleżankę co robiła.', '📅', 'cafe', [
        npc('cd18b-1', 'Cosa hai fatto il weekend?', 'Co robiłaś w weekend?'),
        uOpts('cd18b-2', 'Powiedz że poszłaś do Uffizi:', [
          { italian: 'Sono andata agli Uffizi. È stato bellissimo!', polish: 'Poszłam do Uffizi. Było przepięknie!', correct: true },
          { italian: 'Ho dormito tutto il giorno.', polish: 'Spałam cały dzień.', correct: false },
          { italian: 'Sono stanca.', polish: 'Jestem zmęczona.', correct: false },
        ]),
        npc('cd18b-3', 'Davvero! E ieri?', 'Naprawdę! A wczoraj?'),
        uOpts('cd18b-4', 'Powiedz że zjadłaś pizzę i wróciłaś do hotelu:', [
          { italian: 'Ieri ho mangiato la pizza e sono tornata in hotel.', polish: 'Wczoraj zjadłam pizzę i wróciłam do hotelu.', correct: true },
          { italian: 'Domani vado al museo.', polish: 'Jutro idę do muzeum.', correct: false },
          { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
        ]),
        npc('cd18b-5', 'Che bella vita!', 'Co za piękne życie!'),
      ]),
      conv('c-day18c', 'Plany na jutro', 'Opowiadasz co jutro zamierzasz robić.', '🗓️', undefined, [
        npc('cd18c-1', 'Domani cosa fai?', 'A jutro co robisz?'),
        uOpts('cd18c-2', 'Powiedz że jutro idziesz do muzeum:', [
          { italian: 'Domani vado al museo.', polish: 'Jutro idę do muzeum.', correct: true },
          { italian: 'Ieri sono andata al cinema.', polish: 'Wczoraj poszłam do kina.', correct: false },
          { italian: 'Ho mangiato la pasta.', polish: 'Zjadłam makaron.', correct: false },
        ]),
        npc('cd18c-3', 'Anche io! Andiamo insieme?', 'Ja też! Idziemy razem?'),
        uOpts('cd18c-4', 'Zgodź się z entuzjazmem:', [
          { italian: 'Sì, volentieri! Che bello!', polish: 'Tak, chętnie! Jak fajnie!', correct: true },
          { italian: 'No, mi dispiace.', polish: 'Nie, przykro mi.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd18c-5', 'Perfetto! A domani!', 'Świetnie! Do jutra!'),
      ]),
    ],
  },

  {
    day: 19, week: 3, city: 'Firenze',
    title: 'La famiglia e gli amici',
    goal: 'Opowiem o rodzinie i przyjaciołach',
    emoji: '👨‍👩‍👧', estimatedMinutes: 11, xpReward: 25,
    grammarTip: '„Mio fratello / mia sorella" — bez rodzajnika dla rodziny l.poj.',
    vocabulary: [
      v('w19-1', 'la famiglia', 'rodzina'),
      v('w19-2', 'il padre / la madre', 'ojciec / matka'),
      v('w19-3', 'il fratello / la sorella', 'brat / siostra'),
      v('w19-4', "l'amico / l'amica", 'przyjaciel / przyjaciółka'),
      v('w19-5', 'il marito / la moglie', 'mąż / żona'),
      v('w19-6', 'i figli', 'dzieci'),
    ],
    phrases: [
      p('Ho una sorella e un fratello.', 'Mam siostrę i brata.'),
      p('Mia madre vive a Roma.', 'Moja mama mieszka w Rzymie.'),
      p('Sono single.', 'Jestem singlem/-ką.'),
      p('Ho due figli.', 'Mam dwoje dzieci.'),
      p('Il mio migliore amico si chiama Marco.', 'Mój najlepszy przyjaciel nazywa się Marco.'),
    ],
    miniDialog: [
      npc('d19-1', 'Hai fratelli?', 'Masz rodzeństwo?'),
      { id: 'd19-2', speaker: 'user', italian: 'Sì, una sorella più giovane.', polish: 'Tak, młodszą siostrę.' },
    ],
    practice: [
      ex('p19-1', 'translation', 'Mam siostrę.', 'Ho una sorella.'),
      ex('p19-2', 'fill_blank', '____ madre è gentile. (moja)', 'Mia'),
      ex('p19-3', 'multiple_choice', '„Il marito" to:', 'mąż', { options: ['brat', 'mąż', 'ojciec', 'syn'] }),
      ex('p19-4', 'multiple_choice', '„I figli" to:', 'dzieci', { options: ['synowie', 'dzieci', 'córki', 'przyjaciele'] }),
      ex('p19-5', 'translation', 'Mam siostrę i brata.', 'Ho una sorella e un fratello.'),
      ex('p19-6', 'fill_blank', 'Mia ____ vive a Roma. (mama)', 'madre'),
    ],
    finalConversation: conv('c-day19', 'Poznawanie się', 'Włoska gospodyni Airbnb dopytuje o ciebie.', '👨‍👩‍👧', undefined, [
      npc('cd19-1', 'Allora, sei qui da sola?', 'A jesteś tutaj sama?'),
      uOpts('cd19-2', 'Powiedz że z siostrą:', [
        { italian: 'No, sono con mia sorella.', polish: 'Nie, jestem z moją siostrą.', correct: true },
        { italian: 'Sono stanca.', polish: 'Jestem zmęczona.', correct: false },
        { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
      ]),
      npc('cd19-3', 'Che bello! E i vostri genitori?', 'Jak miło! A wasi rodzice?'),
      uType('cd19-4', 'Powiedz „Mieszkają w Polsce" („vivono in Polonia"):', 'Vivono in Polonia.'),
      npc('cd19-5', 'Belle famiglie polacche!', 'Piękne polskie rodziny!'),
    ]),
    bonusConversations: [
      conv('c-day19b', 'Zdjęcia rodziny', 'Pokazujesz zdjęcia znajomemu.', '📸', undefined, [
        npc('cd19b-1', 'Chi è questa persona?', 'Kto to jest?'),
        uOpts('cd19b-2', 'Powiedz że to twój brat:', [
          { italian: 'È mio fratello. Si chiama Marco.', polish: 'To mój brat. Nazywa się Marco.', correct: true },
          { italian: 'È mia sorella.', polish: 'To moja siostra.', correct: false },
          { italian: 'È il mio amico.', polish: 'To mój przyjaciel.', correct: false },
        ]),
        npc('cd19b-3', 'E questi?', 'A ci?'),
        uOpts('cd19b-4', 'Powiedz że to rodzice:', [
          { italian: 'Sono i miei genitori, il padre e la madre.', polish: 'To moi rodzice, ojciec i matka.', correct: true },
          { italian: 'Sono i miei figli.', polish: 'To moje dzieci.', correct: false },
          { italian: 'Sono i miei amici.', polish: 'To moi przyjaciele.', correct: false },
        ]),
        npc('cd19b-5', 'Che bella famiglia!', 'Co za piękna rodzina!'),
      ]),
      conv('c-day19c', 'Pytanie o stan cywilny', 'Znajomi z Włoch pytają o życie prywatne.', '💍', undefined, [
        npc('cd19c-1', 'Sei sposata?', 'Jesteś zamężna?'),
        uOpts('cd19c-2', 'Powiedz że jesteś singlem:', [
          { italian: 'No, sono single.', polish: 'Nie, jestem singlem.', correct: true },
          { italian: 'Sì, ho due figli.', polish: 'Tak, mam dwoje dzieci.', correct: false },
          { italian: 'Ho un fratello.', polish: 'Mam brata.', correct: false },
        ]),
        npc('cd19c-3', 'E hai un fidanzato?', 'A masz chłopaka?'),
        uOpts('cd19c-4', 'Powiedz że nie, ale masz najlepszego przyjaciela:', [
          { italian: 'No, ma ho un ottimo amico che si chiama Marco.', polish: 'Nie, ale mam świetnego przyjaciela o imieniu Marco.', correct: true },
          { italian: 'Mia sorella è qui.', polish: 'Moja siostra tu jest.', correct: false },
          { italian: 'Ho una prenotazione.', polish: 'Mam rezerwację.', correct: false },
        ]),
        npc('cd19c-5', 'Che bello! Grazie per aver condiviso!', 'Jak fajnie! Dziękuję za podzielenie się!'),
      ]),
    ],
  },

  {
    day: 20, week: 3, city: 'Firenze',
    title: 'Mi serve...',
    goal: 'Poproszę o pomoc lub o coś, czego potrzebuję',
    emoji: '🆘', estimatedMinutes: 10, xpReward: 22,
    grammarTip: '„Mi serve" + l.poj. / „Mi servono" + l.mn.',
    vocabulary: [
      v('w20-1', 'mi serve', 'potrzebuję'),
      v('w20-2', "aiuto", 'pomoc'),
      v('w20-3', 'la farmacia', 'apteka'),
      v('w20-4', 'il medico', 'lekarz'),
      v('w20-5', 'la valigia', 'walizka'),
      v('w20-6', 'aspettare', 'czekać'),
    ],
    phrases: [
      p('Mi serve aiuto.', 'Potrzebuję pomocy.'),
      p('Mi serve una farmacia.', 'Potrzebuję apteki.'),
      p('Può aiutarmi?', 'Może mi pan pomóc?'),
      p('Aspetti un momento.', 'Proszę chwilę poczekać.'),
      p('Non sto bene.', 'Nie czuję się dobrze.'),
    ],
    miniDialog: [
      npc('d20-1', 'Tutto bene?', 'Wszystko ok?'),
      { id: 'd20-2', speaker: 'user', italian: 'No, mi serve una farmacia.', polish: 'Nie, potrzebuję apteki.' },
      npc('d20-3', 'C\'è una farmacia qui vicino.', 'Jest apteka tutaj blisko.'),
    ],
    practice: [
      ex('p20-1', 'translation', 'Potrzebuję pomocy.', 'Mi serve aiuto.'),
      ex('p20-2', 'fill_blank', '____ aiutarmi? (może mi pan pomóc)', 'Può'),
      ex('p20-3', 'multiple_choice', '„La farmacia" to:', 'apteka', { options: ['szpital', 'apteka', 'lekarz', 'sklep'] }),
      ex('p20-4', 'translation', 'Proszę chwilę poczekać.', 'Aspetti un momento.'),
      ex('p20-5', 'fill_blank', 'Mi ____ una farmacia. (potrzebuję)', 'serve'),
    ],
    finalConversation: conv('c-day20', 'W aptece', 'Mała sytuacja awaryjna.', '🆘', undefined, [
      uOpts('cd20-1', 'Wejdź i poproś o pomoc:', [
        { italian: 'Buongiorno, mi serve aiuto.', polish: 'Dzień dobry, potrzebuję pomocy.', correct: true },
        { italian: 'Mi chiamo Marco.', polish: 'Nazywam się Marco.', correct: false },
        { italian: 'Vorrei un caffè.', polish: 'Chciałbym kawę.', correct: false },
      ]),
      npc('cd20-2', 'Certo, cosa Le serve?', 'Pewnie, czego pan potrzebuje?'),
      uType('cd20-3', 'Powiedz że źle się czujesz:', 'Non sto bene.'),
      npc('cd20-4', 'Mi dispiace. Le do qualcosa.', 'Przykro mi. Coś panu dam.'),
    ]),
    bonusConversations: [
      conv('c-day20b', 'Zgubiona walizka', 'Na lotnisku zgubiłeś walizkę.', '🧳', undefined, [
        npc('cd20b-1', 'Posso aiutarla?', 'Mogę pomóc?'),
        uOpts('cd20b-2', 'Powiedz że potrzebujesz pomocy:', [
          { italian: 'Sì, mi serve aiuto. Ho perso la mia valigia.', polish: 'Tak, potrzebuję pomocy. Zgubiłem walizkę.', correct: true },
          { italian: 'Sto bene, grazie.', polish: 'Dobrze, dziękuję.', correct: false },
          { italian: 'Vorrei un caffè.', polish: 'Chciałbym kawę.', correct: false },
        ]),
        npc('cd20b-3', 'Mi dispiace! Aspetti un momento.', 'Przykro mi! Proszę chwilę poczekać.'),
        uOpts('cd20b-4', 'Podziękuj i powiedz że poczekasz:', [
          { italian: 'Grazie, aspetto qui.', polish: 'Dziękuję, poczekam tutaj.', correct: true },
          { italian: 'No, arrivederci.', polish: 'Nie, do widzenia.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd20b-5', 'Subito!', 'Już!'),
      ]),
      conv('c-day20c', 'Wizyta u lekarza', 'Nie czujesz się dobrze we Florencji.', '🏥', undefined, [
        npc('cd20c-1', 'Buongiorno! Come si sente?', 'Dzień dobry! Jak się pan/pani czuje?'),
        uOpts('cd20c-2', 'Powiedz że źle się czujesz:', [
          { italian: 'Non sto bene. Ho bisogno di aiuto.', polish: 'Nie czuję się dobrze. Potrzebuję pomocy.', correct: true },
          { italian: 'Sto benissimo!', polish: 'Czuję się świetnie!', correct: false },
          { italian: 'Vorrei un gelato.', polish: 'Chciałabym lody.', correct: false },
        ]),
        npc('cd20c-3', 'Capisco. Aspetti, chiamo il medico.', 'Rozumiem. Proszę poczekać, wzywam lekarza.'),
        uOpts('cd20c-4', 'Podziękuj:', [
          { italian: 'Grazie mille, molto gentile.', polish: 'Wielkie dzięki, bardzo uprzejmy/a.', correct: true },
          { italian: 'Va bene, ciao.', polish: 'OK, pa.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd20c-5', 'Prego! Si accomodi.', 'Proszę! Proszę usiąść.'),
      ]),
    ],
  },

  {
    day: 21, week: 3, city: 'Firenze',
    title: 'Recap: Firenze',
    goal: 'Dzień w Toskanii ciągiem: hotel + zakupy + small talk',
    emoji: '🏛️', estimatedMinutes: 14, xpReward: 40,
    grammarTip: 'Trzy tygodnie za tobą! Każda twoja rozmowa robi się naturalniejsza.',
    vocabulary: [
      v('w21-1', 'davvero', 'naprawdę'),
      v('w21-2', "comunque", 'tak czy inaczej'),
      v('w21-3', 'a proposito', 'a propos'),
    ],
    phrases: [
      p('A proposito, hai sentito?', 'A propos, słyszałeś?'),
      p('Comunque, parliamone dopo.', 'Tak czy inaczej, pogadamy później.'),
    ],
    miniDialog: [
      npc('d21-1', 'A proposito, dove vai domani?', 'A propos, gdzie jutro idziesz?'),
      { id: 'd21-2', speaker: 'user', italian: 'Vado al mercato di San Lorenzo.', polish: 'Idę na targ San Lorenzo.' },
    ],
    practice: [
      ex('p21-1', 'translation', 'Wczoraj poszłam na zakupy.', 'Ieri sono andata a fare shopping.'),
      ex('p21-2', 'translation', 'Mam rezerwację na nazwisko Anna.', "Ho una prenotazione a nome Anna."),
      ex('p21-3', 'multiple_choice', '„Davvero" znaczy:', 'naprawdę', { options: ['nigdy', 'naprawdę', 'może', 'OK'] }),
      ex('p21-4', 'translation', 'Wczoraj poszłam do muzeum.', 'Ieri sono andata al museo.'),
      ex('p21-5', 'fill_blank', 'A ____, dove vai domani? (propos)', 'proposito'),
    ],
    finalConversation: conv('c-day21', 'Wieczór z gospodynią', 'Pogawędka przy lampce wina.', '🍷', 'hotel', [
      npc('cd21-1', 'Allora, com\'è andata oggi?', 'No i jak ci dziś poszło?'),
      uType('cd21-2', 'Powiedz: poszłam na zakupy i zjadłam pizzę:', 'Sono andata a fare shopping e ho mangiato una pizza.'),
      npc('cd21-3', 'Davvero? E ti è piaciuto Firenze?', 'Naprawdę? A podobała ci się Florencja?'),
      uOpts('cd21-4', 'Tak, bardzo:', [
        { italian: 'Sì, mi piace moltissimo!', polish: 'Tak, bardzo mi się podoba!', correct: true },
        { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
        { italian: 'Mi serve aiuto.', polish: 'Potrzebuję pomocy.', correct: false },
      ]),
      npc('cd21-5', 'Domani vai a Venezia?', 'Jutro jedziesz do Wenecji?'),
      uOpts('cd21-6', 'Tak, jutro rano:', [
        { italian: 'Sì, parto domani mattina.', polish: 'Tak, wyjeżdżam jutro rano.', correct: true },
        { italian: 'Ho freddo.', polish: 'Jest mi zimno.', correct: false },
        { italian: 'Posso pagare?', polish: 'Mogę zapłacić?', correct: false },
      ]),
    ]),
    bonusConversations: [
      conv('c-day21b', 'Targ San Lorenzo', 'Kupujesz pamiątkę na targu.', '🛍️', undefined, [
        npc('cd21b-1', 'Buongiorno! Cosa cerca?', 'Dzień dobry! Czego szuka?'),
        uOpts('cd21b-2', 'Powiedz że szukasz prezentu:', [
          { italian: 'Cerco un regalo, qualcosa di tipico.', polish: 'Szukam prezentu, czegoś typowego.', correct: true },
          { italian: 'Vorrei dormire.', polish: 'Chciałbym spać.', correct: false },
          { italian: 'Il conto, per favore.', polish: 'Rachunek, proszę.', correct: false },
        ]),
        npc('cd21b-3', 'Ecco questa sciarpa! È bellissima!', 'Proszę ten szalik! Jest przepiękny!'),
        uOpts('cd21b-4', 'Zapytaj o cenę:', [
          { italian: 'Quanto costa?', polish: 'Ile kosztuje?', correct: true },
          { italian: 'Lo prendo!', polish: 'Wezmę!', correct: false },
          { italian: 'Non mi piace.', polish: 'Nie lubię.', correct: false },
        ]),
        npc('cd21b-5', 'Venti euro. È in saldo!', 'Dwadzieścia euro. Jest na wyprzedaży!'),
        uOpts('cd21b-6', 'Weź i podziękuj:', [
          { italian: 'Perfetto! Lo prendo. Grazie!', polish: 'Świetnie! Wezmę. Dziękuję!', correct: true },
          { italian: 'No, mi dispiace.', polish: 'Nie, przykro mi.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
      ]),
      conv('c-day21c', 'Restauracja polecana przez gospodarza', 'Gospodarz poleca ci swoje ulubione miejsce.', '🍷', 'hotel', [
        npc('cd21c-1', 'A proposito, conosci un buon ristorante?', 'A propos, znasz dobrą restaurację?'),
        uOpts('cd21c-2', 'Poproś o polecenie:', [
          { italian: 'No, cosa mi consiglia?', polish: 'Nie, co mi pan/pani poleca?', correct: true },
          { italian: 'Davvero? Incredibile!', polish: 'Naprawdę? Niesamowite!', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd21c-3', 'La Trattoria da Marco, in Via Ghibellina. È buonissima!', 'Trattoria da Marco, na Via Ghibellina. Jest pyszna!'),
        uOpts('cd21c-4', 'Podziękuj i powiedz że się wybierasz:', [
          { italian: 'Grazie! Vado domani sera.', polish: 'Dziękuję! Idę jutro wieczorem.', correct: true },
          { italian: 'Comunque, non mi piace.', polish: 'Tak czy inaczej, nie lubię.', correct: false },
          { italian: 'Ho fame adesso.', polish: 'Jestem teraz głodna.', correct: false },
        ]),
        npc('cd21c-5', 'Ottima scelta! Buona serata!', 'Świetny wybór! Miłego wieczoru!'),
      ]),
    ],
  },

  // ═══════════════════════════════════════════════════════
  // 🔵 TYDZIEŃ 4 — VENEZIA / MILANO: PŁYNNOŚĆ
  // ═══════════════════════════════════════════════════════
  {
    day: 22, week: 4, city: 'Venezia',
    title: 'Penso che...',
    goal: 'Wyrażę opinię — „myślę że", „uważam że"',
    emoji: '💭', estimatedMinutes: 12, xpReward: 28,
    grammarTip: '„Penso che" + congiuntivo, ale w mowie potocznej Włosi też używają indicativo.',
    vocabulary: [
      v('w22-1', 'penso che', 'myślę że'),
      v('w22-2', 'secondo me', 'według mnie'),
      v('w22-3', 'sono d\'accordo', 'zgadzam się'),
      v('w22-4', 'non sono d\'accordo', 'nie zgadzam się'),
      v('w22-5', 'è vero', 'to prawda'),
      v('w22-6', 'è importante', 'to ważne'),
    ],
    phrases: [
      p('Secondo me, è bellissimo.', 'Według mnie to przepiękne.'),
      p('Penso che sia una buona idea.', 'Myślę, że to dobry pomysł.'),
      p("Non sono d'accordo.", 'Nie zgadzam się.'),
      p('Hai ragione!', 'Masz rację!'),
      p('È importante studiare.', 'Ważne jest, żeby się uczyć.'),
    ],
    miniDialog: [
      npc('d22-1', 'Secondo te, Venezia o Roma?', 'Twoim zdaniem, Wenecja czy Rzym?'),
      { id: 'd22-2', speaker: 'user', italian: 'Penso che Venezia sia più romantica.', polish: 'Myślę, że Wenecja jest bardziej romantyczna.' },
    ],
    practice: [
      ex('p22-1', 'translation', 'Masz rację!', 'Hai ragione!'),
      ex('p22-2', 'fill_blank', '____ me, è bellissimo. (według)', 'Secondo'),
      ex('p22-3', 'multiple_choice', '„Sono d\'accordo" =', 'zgadzam się', { options: ['nie wiem', 'zgadzam się', 'wątpię', 'czekam'] }),
      ex('p22-4', 'multiple_choice', '„È vero" znaczy:', 'to prawda', { options: ['nie wiem', 'to prawda', 'może', 'zgadzam się'] }),
      ex('p22-5', 'translation', 'Według mnie to piękne.', 'Secondo me è bellissimo.'),
      ex('p22-6', 'fill_blank', 'Penso ____ Venezia sia romantica. (że)', 'che'),
    ],
    finalConversation: conv('c-day22', 'Pogadanka na placu', 'Włoch zaprasza cię do dyskusji.', '💭', undefined, [
      npc('cd22-1', 'Cosa pensi di Venezia?', 'Co myślisz o Wenecji?'),
      uType('cd22-2', 'Powiedz: według mnie jest piękna ale droga:', 'Secondo me è bellissima ma cara.'),
      npc('cd22-3', 'Hai ragione, è vero!', 'Masz rację, to prawda!'),
      uOpts('cd22-4', 'Powiedz że się zgadzasz:', [
        { italian: 'Sì, sono d\'accordo.', polish: 'Tak, zgadzam się.', correct: true },
        { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
        { italian: 'Mi serve aiuto.', polish: 'Potrzebuję pomocy.', correct: false },
      ]),
    ]),
    bonusConversations: [
      conv('c-day22b', 'Dyskusja o kinie', 'Pytasz o opinie na temat włoskiego kina.', '🎬', undefined, [
        npc('cd22b-1', 'Hai visto un buon film italiano?', 'Widziałaś jakiś dobry włoski film?'),
        uOpts('cd22b-2', 'Powiedz że tak i że ci się podobał:', [
          { italian: 'Sì! Secondo me è stato bellissimo.', polish: 'Tak! Według mnie był przepiękny.', correct: true },
          { italian: 'Non sono d\'accordo.', polish: 'Nie zgadzam się.', correct: false },
          { italian: 'È importante dormire.', polish: 'Ważne jest żeby spać.', correct: false },
        ]),
        npc('cd22b-3', 'Anch\'io! Penso che il cinema italiano sia il migliore.', 'Ja też! Myślę że włoskie kino jest najlepsze.'),
        uOpts('cd22b-4', 'Zgódź się:', [
          { italian: 'Sono d\'accordo! È vero.', polish: 'Zgadzam się! To prawda.', correct: true },
          { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd22b-5', 'Esatto! Hai ragione!', 'Dokładnie! Masz rację!'),
      ]),
      conv('c-day22c', 'Debata o mieście', 'Kłócisz się przyjacielsko o to, które miasto jest lepsze.', '🏙️', undefined, [
        npc('cd22c-1', 'Secondo te, Milano è meglio di Roma?', 'Według ciebie Mediolan jest lepszy od Rzymu?'),
        uOpts('cd22c-2', 'Nie zgódź się:', [
          { italian: 'Non sono d\'accordo! Secondo me Roma è meglio.', polish: 'Nie zgadzam się! Według mnie Rzym jest lepszy.', correct: true },
          { italian: 'Sono d\'accordo.', polish: 'Zgadzam się.', correct: false },
          { italian: 'È vero.', polish: 'To prawda.', correct: false },
        ]),
        npc('cd22c-3', 'Davvero? Perché?', 'Naprawdę? Dlaczego?'),
        uOpts('cd22c-4', 'Powiedz że Roma jest bardziej romantyczna:', [
          { italian: 'Penso che Roma sia più romantica.', polish: 'Myślę że Rzym jest bardziej romantyczny.', correct: true },
          { italian: 'È importante lavorare.', polish: 'Ważne jest żeby pracować.', correct: false },
          { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
        ]),
        npc('cd22c-5', 'Hai ragione, forse!', 'Może i masz rację!'),
      ]),
    ],
  },

  {
    day: 23, week: 4, city: 'Venezia',
    title: 'Vorrei... mi piacerebbe...',
    goal: 'Powiem czego bym chciał (tryb warunkowy)',
    emoji: '🌙', estimatedMinutes: 12, xpReward: 28,
    grammarTip: '„Vorrei / Mi piacerebbe" — najbardziej eleganckie formy próśb i marzeń.',
    vocabulary: [
      v('w23-1', 'vorrei', 'chciałbym/-łabym'),
      v('w23-2', 'mi piacerebbe', 'chętnie bym...'),
      v('w23-3', 'potrebbe', 'mógłby/-łaby'),
      v('w23-4', 'sarebbe bello', 'byłoby fajnie'),
      v('w23-5', 'forse', 'może'),
    ],
    phrases: [
      p('Vorrei vivere in Italia.', 'Chciałabym mieszkać we Włoszech.'),
      p('Mi piacerebbe imparare l\'italiano.', 'Chętnie nauczyłbym się włoskiego.'),
      p('Potrebbe ripetere, per favore?', 'Mógłby pan powtórzyć?'),
      p('Sarebbe bello andare in Sicilia.', 'Byłoby fajnie pojechać na Sycylię.'),
    ],
    miniDialog: [
      npc('d23-1', 'Cosa vorresti fare un giorno?', 'Co chciałabyś kiedyś zrobić?'),
      { id: 'd23-2', speaker: 'user', italian: 'Mi piacerebbe vivere a Roma.', polish: 'Chciałabym mieszkać w Rzymie.' },
    ],
    practice: [
      ex('p23-1', 'translation', 'Chciałbym kawę i tiramisu.', 'Vorrei un caffè e un tiramisù.'),
      ex('p23-2', 'translation', 'Byłoby fajnie pojechać na Sycylię.', 'Sarebbe bello andare in Sicilia.'),
      ex('p23-3', 'fill_blank', '____ ripetere, per favore? (mógłby pan)', 'Potrebbe'),
      ex('p23-4', 'multiple_choice', '„Forse" znaczy:', 'może', { options: ['nigdy', 'może', 'zawsze', 'potem'] }),
      ex('p23-5', 'translation', 'Byłoby fajnie pojechać na Sycylię.', 'Sarebbe bello andare in Sicilia.'),
      ex('p23-6', 'fill_blank', 'Mi ____ vivere in Italia. (chętnie bym)', 'piacerebbe'),
    ],
    finalConversation: conv('c-day23', 'Marzenia o przyszłości', 'Rozmowa w gondoli z gondolierem.', '🚣', undefined, [
      npc('cd23-1', 'Allora, ti piace l\'Italia?', 'No i jak, podobają ci się Włochy?'),
      uType('cd23-2', 'Powiedz: bardzo, chciałabym tu mieszkać:', 'Moltissimo, vorrei vivere qui.'),
      npc('cd23-3', 'Davvero? Dove?', 'Naprawdę? Gdzie?'),
      uOpts('cd23-4', 'W Rzymie albo we Florencji:', [
        { italian: 'Forse a Roma o a Firenze.', polish: 'Może w Rzymie albo we Florencji.', correct: true },
        { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        { italian: 'Sono stanca.', polish: 'Jestem zmęczona.', correct: false },
      ]),
    ]),
    bonusConversations: [
      conv('c-day23b', 'Marzenia o przyszłości', 'Rozmawiasz z koleżanką o planach.', '🌙', undefined, [
        npc('cd23b-1', 'Cosa faresti se potessi?', 'Co byś zrobiła gdybyś mogła?'),
        uOpts('cd23b-2', 'Powiedz że chciałabyś mieszkać w Italii:', [
          { italian: 'Vorrei vivere in Italia. Sarebbe bellissimo!', polish: 'Chciałabym mieszkać we Włoszech. Byłoby pięknie!', correct: true },
          { italian: 'Forse domani.', polish: 'Może jutro.', correct: false },
          { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
        ]),
        npc('cd23b-3', 'Anch\'io! Mi piacerebbe imparare meglio l\'italiano.', 'Ja też! Chętnie nauczyłabym się lepiej włoskiego.'),
        uOpts('cd23b-4', 'Zachęć ją:', [
          { italian: 'Sarebbe bello! Potremmo studiare insieme.', polish: 'Byłoby fajnie! Mogłybyśmy razem się uczyć.', correct: true },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd23b-5', 'Che bella idea!', 'Co za piękny pomysł!'),
      ]),
      conv('c-day23c', 'Prośba o powtórzenie', 'Nie zrozumiałeś i prosisz o powtórzenie.', '🗣️', undefined, [
        npc('cd23c-1', 'Allora, come dicevo, mi piacerebbe tanto...', 'No więc jak mówiłam, bardzo bym chciała...'),
        uOpts('cd23c-2', 'Grzecznie poproś o powtórzenie:', [
          { italian: 'Scusi, potrebbe ripetere più lentamente?', polish: 'Przepraszam, mógłby pan powtórzyć wolniej?', correct: true },
          { italian: 'Va bene, capisco.', polish: 'OK, rozumiem.', correct: false },
          { italian: 'Sono d\'accordo.', polish: 'Zgadzam się.', correct: false },
        ]),
        npc('cd23c-3', 'Certo! Mi piacerebbe tornare a Roma.', 'Oczywiście! Chciałabym wrócić do Rzymu.'),
        uOpts('cd23c-4', 'Powiedz że to piękny pomysł:', [
          { italian: 'Che bella idea! Sarebbe bello!', polish: 'Co za piękny pomysł! Byłoby fajnie!', correct: true },
          { italian: 'Forse no.', polish: 'Może nie.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd23c-5', 'Sì! Vieni con me?', 'Tak! Jedziesz ze mną?'),
      ]),
    ],
  },

  {
    day: 24, week: 4, city: 'Venezia',
    title: 'Modi di dire (idiomy)',
    goal: 'Wpadnę w naturalne włoskie wyrażenia',
    emoji: '🎭', estimatedMinutes: 11, xpReward: 25,
    grammarTip: 'Te zwroty nie tłumaczą się dosłownie — wbij je „jak są".',
    vocabulary: [
      v('w24-1', 'in bocca al lupo', 'powodzenia (dosł. w paszczę wilka)'),
      v('w24-2', "crepi (il lupo)", 'dzięki / odpowiedź na „in bocca al lupo"'),
      v('w24-3', "non vedo l'ora", 'nie mogę się doczekać'),
      v('w24-4', 'che peccato!', 'jaka szkoda!'),
      v('w24-5', 'figurati!', 'nie ma za co!'),
      v('w24-6', 'meno male!', 'całe szczęście!'),
    ],
    phrases: [
      p('In bocca al lupo per l\'esame!', 'Powodzenia na egzaminie!'),
      p('Crepi!', 'Dzięki! (odpowiedź)'),
      p('Non vedo l\'ora di tornare!', 'Nie mogę się doczekać powrotu!'),
      p('Che peccato!', 'Jaka szkoda!'),
      p('Figurati, è stato un piacere.', 'Nie ma za co, cała przyjemność.'),
    ],
    miniDialog: [
      npc('d24-1', 'Domani ho un colloquio importante.', 'Jutro mam ważną rozmowę.'),
      { id: 'd24-2', speaker: 'user', italian: 'In bocca al lupo!', polish: 'Powodzenia!' },
      npc('d24-3', 'Crepi!', 'Dzięki!'),
    ],
    practice: [
      ex('p24-1', 'multiple_choice', 'Co odpowiesz na „In bocca al lupo!"?', 'Crepi!', { options: ['Grazie!', 'Crepi!', 'Salute!', 'Prego!'] }),
      ex('p24-2', 'translation', 'Nie mogę się doczekać!', "Non vedo l'ora!"),
      ex('p24-3', 'multiple_choice', '„Figurati!" znaczy:', 'nie ma za co', { options: ['szkoda', 'nie ma za co', 'pewnie', 'czemu nie'] }),
      ex('p24-4', 'multiple_choice', '„Meno male!" znaczy:', 'całe szczęście', { options: ['jaka szkoda', 'całe szczęście', 'powodzenia', 'nie ma za co'] }),
      ex('p24-5', 'translation', 'Jaka szkoda!', 'Che peccato!'),
      ex('p24-6', 'fill_blank', "Non vedo l'____ di tornare! (mogę się doczekać)", 'ora'),
    ],
    finalConversation: conv('c-day24', 'Po koncercie', 'Wpadasz na znajomego po wydarzeniu.', '🎭', undefined, [
      npc('cd24-1', 'Allora, com\'è stato il concerto?', 'No i jak koncert?'),
      uOpts('cd24-2', 'Powiedz że super, nie mogłeś się doczekać:', [
        { italian: 'Bellissimo! Non vedevo l\'ora!', polish: 'Przepięknie! Nie mogłem się doczekać!', correct: true },
        { italian: 'Sono stanca.', polish: 'Jestem zmęczona.', correct: false },
        { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
      ]),
      npc('cd24-3', 'Domani parto per Milano. In bocca al lupo a te!', 'Jutro jadę do Mediolanu. Powodzenia tobie!'),
      uType('cd24-4', 'Odpowiedz „crepi" i życz dobrej podróży („buon viaggio"):', 'Crepi! Buon viaggio!'),
    ]),
    bonusConversations: [
      conv('c-day24b', 'Życzenia przed egzaminem', 'Znajomy ma jutro ważny egzamin.', '📚', undefined, [
        npc('cd24b-1', 'Domani ho l\'esame finale. Sono nervoso.', 'Jutro mam finałowy egzamin. Jestem zdenerwowany.'),
        uOpts('cd24b-2', 'Życz mu powodzenia:', [
          { italian: 'In bocca al lupo! Ce la farai!', polish: 'Powodzenia! Dasz radę!', correct: true },
          { italian: 'Che peccato!', polish: 'Jaka szkoda!', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd24b-3', 'Crepi! Grazie mille!', 'Dzięki! Wielkie dzięki!'),
        uOpts('cd24b-4', 'Powiedz że nie może się doczekać jego wyniku:', [
          { italian: 'Non vedo l\'ora di sapere il risultato!', polish: 'Nie mogę się doczekać wyników!', correct: true },
          { italian: 'Che peccato per te.', polish: 'Jaka szkoda dla ciebie.', correct: false },
          { italian: 'Meno male.', polish: 'Całe szczęście.', correct: false },
        ]),
        npc('cd24b-5', 'Grazie! Ti mando un messaggio!', 'Dzięki! Wyślę ci wiadomość!'),
      ]),
      conv('c-day24c', 'Całe szczęście!', 'Rozmawa po małej przygodzie.', '😅', undefined, [
        npc('cd24c-1', 'Hai quasi perso il treno!', 'Prawie przegapiłaś pociąg!'),
        uOpts('cd24c-2', 'Powiedz całe szczęście:', [
          { italian: 'Meno male! Ce l\'ho fatta!', polish: 'Całe szczęście! Zdążyłam!', correct: true },
          { italian: 'Che peccato!', polish: 'Jaka szkoda!', correct: false },
          { italian: 'In bocca al lupo!', polish: 'Powodzenia!', correct: false },
        ]),
        npc('cd24c-3', 'Hai ragione! Era una bella avventura!', 'Masz rację! To było niezłe przygody!'),
        uOpts('cd24c-4', 'Powiedz że nie mogłaś się doczekać dotarcia do Wenecji:', [
          { italian: 'Non vedevo l\'ora di arrivare a Venezia!', polish: 'Nie mogłam się doczekać dotarcia do Wenecji!', correct: true },
          { italian: 'Figurati, era niente.', polish: 'Nie ma za co, to było nic.', correct: false },
          { italian: 'Mi dispiace tanto.', polish: 'Bardzo mi przykro.', correct: false },
        ]),
        npc('cd24c-5', 'Venezia ti aspetta!', 'Wenecja na ciebie czeka!'),
      ]),
    ],
  },

  {
    day: 25, week: 4, city: 'Milano',
    title: 'Telefonata in italiano',
    goal: 'Odbiorę telefon i zarezerwuję coś przez telefon',
    emoji: '📞', estimatedMinutes: 11, xpReward: 25,
    grammarTip: 'Włosi mówią „Pronto?" zamiast „Halo?".',
    vocabulary: [
      v('w25-1', 'pronto?', 'halo? (przy telefonie)'),
      v('w25-2', 'chi parla?', 'kto mówi?'),
      v('w25-3', 'attimo', 'chwilkę'),
      v('w25-4', 'richiamare', 'oddzwonić'),
      v('w25-5', 'lasciare un messaggio', 'zostawić wiadomość'),
    ],
    phrases: [
      p('Pronto, sono Anna.', 'Halo, tu Anna.'),
      p('Posso parlare con il signor Rossi?', 'Mogę rozmawiać z panem Rossi?'),
      p('Un attimo, per favore.', 'Chwileczkę proszę.'),
      p('Posso richiamare più tardi?', 'Mogę oddzwonić później?'),
      p('Vorrei prenotare per stasera.', 'Chciałbym zarezerwować na wieczór.'),
    ],
    miniDialog: [
      npc('d25-1', 'Pronto, ristorante Da Mario.', 'Halo, restauracja Da Mario.'),
      { id: 'd25-2', speaker: 'user', italian: 'Buonasera, vorrei prenotare un tavolo.', polish: 'Dobry wieczór, chciałbym zarezerwować stolik.' },
    ],
    practice: [
      ex('p25-1', 'translation', 'Halo, tu Marco.', 'Pronto, sono Marco.'),
      ex('p25-2', 'fill_blank', 'Un ____, per favore. (chwileczkę)', 'attimo'),
      ex('p25-3', 'multiple_choice', '„Pronto?" po włosku = ?', 'halo? (przy telefonie)', { options: ['szybko!', 'halo? (przy telefonie)', 'gotowe!', 'wejdź!'] }),
      ex('p25-4', 'translation', 'Mogę oddzwonić później?', 'Posso richiamare più tardi?'),
      ex('p25-5', 'fill_blank', 'Vorrei ____ un tavolo per stasera. (zarezerwować)', 'prenotare'),
    ],
    finalConversation: conv('c-day25', 'Telefon do restauracji', 'Dzwonisz zarezerwować stolik na wieczór.', '📞', undefined, [
      npc('cd25-1', 'Pronto, ristorante Bellavista.', 'Halo, restauracja Bellavista.'),
      uType('cd25-2', 'Powiedz dobry wieczór + rezerwacja na 4 osoby:', 'Buonasera, vorrei prenotare un tavolo per quattro.'),
      npc('cd25-3', 'A che ora?', 'O której?'),
      uOpts('cd25-4', 'O 20:00:', [
        { italian: 'Alle otto.', polish: 'O ósmej.', correct: true },
        { italian: 'Mi piace.', polish: 'Lubię.', correct: false },
        { italian: 'Sono italiana.', polish: 'Jestem Włoszką.', correct: false },
      ]),
      npc('cd25-5', 'A che nome?', 'Na jakie nazwisko?'),
      uType('cd25-6', 'Powiedz: na nazwisko Nowak:', 'A nome Nowak.'),
      npc('cd25-7', 'Perfetto, a stasera!', 'Świetnie, do wieczora!'),
    ]),
    bonusConversations: [
      conv('c-day25b', 'Nieodebrane połączenie', 'Oddzwaniasz do restauracji.', '📱', undefined, [
        npc('cd25b-1', 'Pronto, ristorante Da Lucia.', 'Halo, restauracja Da Lucia.'),
        uOpts('cd25b-2', 'Powiedz że dzwonisz ponownie:', [
          { italian: 'Buonasera, richiamo per una prenotazione.', polish: 'Dobry wieczór, dzwonię ponownie w sprawie rezerwacji.', correct: true },
          { italian: 'Mi chiamo Anna.', polish: 'Nazywam się Anna.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd25b-3', 'Certo! A che nome?', 'Oczywiście! Na jakie nazwisko?'),
        uOpts('cd25b-4', 'Podaj nazwisko:', [
          { italian: 'A nome Kowalski.', polish: 'Na nazwisko Kowalski.', correct: true },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd25b-5', 'Perfetto! A stasera, signore!', 'Świetnie! Do wieczora, panie!'),
      ]),
      conv('c-day25c', 'Telefon po włosku', 'Ktoś dzwoni do ciebie.', '📞', undefined, [
        npc('cd25c-1', 'Pronto?', 'Halo?'),
        uOpts('cd25c-2', 'Odpowiedz i powiedz jak masz na imię:', [
          { italian: 'Pronto, sono Anna.', polish: 'Halo, tu Anna.', correct: true },
          { italian: 'Buongiorno!', polish: 'Dzień dobry!', correct: false },
          { italian: 'Mi chiamo, sì.', polish: 'Nazywam się, tak.', correct: false },
        ]),
        npc('cd25c-3', 'Ah Anna! Sono Marco. Un attimo per favore.', 'Och Anna! Tu Marco. Chwileczkę.'),
        uOpts('cd25c-4', 'Powiedz że poczekasz:', [
          { italian: 'Sì, certo, aspetto.', polish: 'Tak, oczywiście, czekam.', correct: true },
          { italian: 'Arrivederci.', polish: 'Do widzenia.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd25c-5', 'Grazie per aver aspettato!', 'Dziękuję za czekanie!'),
      ]),
    ],
  },

  {
    day: 26, week: 4, city: 'Milano',
    title: 'Sentimenti',
    goal: 'Powiem co czuję — zmęczenie, radość, niepokój',
    emoji: '💗', estimatedMinutes: 11, xpReward: 25,
    grammarTip: '„Mi sento + przymiotnik" — czuję się.',
    vocabulary: [
      v('w26-1', 'mi sento', 'czuję się'),
      v('w26-2', 'felice', 'szczęśliwy/-a'),
      v('w26-3', 'triste', 'smutny/-a'),
      v('w26-4', 'arrabbiato', 'wkurzony'),
      v('w26-5', 'nervoso', 'zdenerwowany'),
      v('w26-6', 'rilassato', 'rozluźniony'),
      v('w26-7', 'innamorato', 'zakochany'),
    ],
    phrases: [
      p('Mi sento felice oggi.', 'Czuję się dziś szczęśliwy.'),
      p('Sono un po\' triste.', 'Jestem trochę smutna.'),
      p('Sei arrabbiato?', 'Jesteś wkurzony?'),
      p('Mi rilasso al mare.', 'Odpoczywam nad morzem.'),
      p('Sono innamorato dell\'Italia!', 'Zakochałem się we Włoszech!'),
    ],
    miniDialog: [
      npc('d26-1', 'Come ti senti oggi?', 'Jak się dziś czujesz?'),
      { id: 'd26-2', speaker: 'user', italian: 'Mi sento benissimo!', polish: 'Czuję się świetnie!' },
    ],
    practice: [
      ex('p26-1', 'translation', 'Czuję się szczęśliwa.', 'Mi sento felice.'),
      ex('p26-2', 'fill_blank', 'Sono innamorato ____ Italia. (we Włoszech)', "dell'"),
      ex('p26-3', 'multiple_choice', '„Rilassato" =', 'rozluźniony', { options: ['wściekły', 'smutny', 'rozluźniony', 'głodny'] }),
      ex('p26-4', 'multiple_choice', '„Triste" znaczy:', 'smutny', { options: ['szczęśliwy', 'smutny', 'wkurzony', 'zakochany'] }),
      ex('p26-5', 'translation', 'Jestem trochę smutna.', "Sono un po' triste."),
      ex('p26-6', 'fill_blank', 'Mi ____ felice oggi! (czuję się)', 'sento'),
    ],
    finalConversation: conv('c-day26', 'Wieczór w Mediolanie', 'Po długim dniu zwierzasz się przyjacielowi.', '💗', undefined, [
      npc('cd26-1', 'Allora, come stai dopo questa giornata?', 'No i jak po tym dniu?'),
      uType('cd26-2', 'Powiedz: zmęczona ale szczęśliwa:', 'Stanca ma felice.'),
      npc('cd26-3', 'Ti capisco. Anch\'io mi sento così.', 'Rozumiem. Ja też tak się czuję.'),
      uOpts('cd26-4', 'Powiedz że zakochałaś się we Włoszech:', [
        { italian: 'Sono innamorata dell\'Italia!', polish: 'Zakochałam się we Włoszech!', correct: true },
        { italian: 'Buon viaggio!', polish: 'Dobrej podróży!', correct: false },
        { italian: 'Mi serve aiuto.', polish: 'Potrzebuję pomocy.', correct: false },
      ]),
    ]),
    bonusConversations: [
      conv('c-day26b', 'Uczucia po dniu', 'Opisujesz jak się czujesz po pełnym dniu.', '💗', 'cafe', [
        npc('cd26b-1', 'Come ti senti dopo la giornata?', 'Jak się czujesz po tym dniu?'),
        uOpts('cd26b-2', 'Powiedz że jesteś zmęczona ale szczęśliwa:', [
          { italian: 'Sono stanca ma mi sento felice!', polish: 'Jestem zmęczona, ale czuję się szczęśliwa!', correct: true },
          { italian: 'Sono nervosa e arrabbiata.', polish: 'Jestem zdenerwowana i wkurzona.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd26b-3', 'Che bello! Anch\'io mi sento rilassata.', 'Jak fajnie! Ja też czuję się rozluźniona.'),
        uOpts('cd26b-4', 'Powiedz że zakochałaś się w Mediolanie:', [
          { italian: 'Sono innamorata di Milano!', polish: 'Zakochałam się w Mediolanie!', correct: true },
          { italian: 'Mi sento triste.', polish: 'Czuję się smutna.', correct: false },
          { italian: 'Sono arrabbiata.', polish: 'Jestem wkurzona.', correct: false },
        ]),
        npc('cd26b-5', 'Benvenuta nel club!', 'Witaj w klubie!'),
      ]),
      conv('c-day26c', 'Zły dzień', 'Rozmawiasz o trudniejszym momencie.', '😔', undefined, [
        npc('cd26c-1', 'Tutto bene? Sembri un po\' giù.', 'Wszystko OK? Wyglądasz trochę przygnębiona.'),
        uOpts('cd26c-2', 'Powiedz że jesteś trochę smutna:', [
          { italian: 'Sono un po\' triste, ho perso il portafoglio.', polish: 'Jestem trochę smutna, zgubiłam portfel.', correct: true },
          { italian: 'Mi sento benissimo!', polish: 'Czuję się świetnie!', correct: false },
          { italian: 'Sono innamorata.', polish: 'Jestem zakochana.', correct: false },
        ]),
        npc('cd26c-3', 'Mi dispiace tanto! Posso aiutarti?', 'Bardzo mi przykro! Mogę ci pomóc?'),
        uOpts('cd26c-4', 'Podziękuj i powiedz że dasz sobie radę:', [
          { italian: 'Grazie, sei gentile. Ce la faccio!', polish: 'Dziękuję, jesteś miły/a. Dam sobie radę!', correct: true },
          { italian: 'No, arrivederci.', polish: 'Nie, do widzenia.', correct: false },
          { italian: 'Mi serve una farmacia.', polish: 'Potrzebuję apteki.', correct: false },
        ]),
        npc('cd26c-5', 'Brava! Sei forte!', 'Brawo! Jesteś silna!'),
      ]),
    ],
  },

  {
    day: 27, week: 4, city: 'Milano',
    title: 'Raccontare una storia',
    goal: 'Opowiem krótką historię — co, kiedy, dlaczego',
    emoji: '📖', estimatedMinutes: 13, xpReward: 30,
    grammarTip: '„Perché" = dlaczego / ponieważ (zależy od kontekstu).',
    vocabulary: [
      v('w27-1', 'allora', 'no więc'),
      v('w27-2', 'poi', 'potem'),
      v('w27-3', 'dopo', 'potem / po'),
      v('w27-4', 'perché', 'dlaczego / bo'),
      v('w27-5', 'finalmente', 'wreszcie'),
      v('w27-6', 'tutto a un tratto', 'nagle'),
    ],
    phrases: [
      p('Allora, sono andata al museo...', 'No więc poszłam do muzeum...'),
      p('Poi ho mangiato qualcosa.', 'Potem coś zjadłam.'),
      p('E finalmente sono tornata in hotel.', 'I wreszcie wróciłam do hotelu.'),
      p('Perché ero stanca.', 'Bo byłam zmęczona.'),
      p('Tutto a un tratto è iniziato a piovere.', 'Nagle zaczęło padać.'),
    ],
    miniDialog: [
      npc('d27-1', 'Raccontami della tua giornata!', 'Opowiedz o swoim dniu!'),
      { id: 'd27-2', speaker: 'user', italian: 'Allora, sono andata al Duomo, poi ho mangiato la pizza...', polish: 'No więc poszłam do Duomo, potem zjadłam pizzę...' },
    ],
    practice: [
      ex('p27-1', 'translation', 'Potem zjadłam lody.', 'Poi ho mangiato un gelato.'),
      ex('p27-2', 'fill_blank', '____ ho mangiato. (potem)', 'Dopo'),
      ex('p27-3', 'translation', 'Wreszcie wróciłam.', 'Finalmente sono tornata.'),
      ex('p27-4', 'multiple_choice', '„Finalmente" znaczy:', 'wreszcie', { options: ['nagle', 'wreszcie', 'potem', 'bo'] }),
      ex('p27-5', 'translation', 'Nagle zaczęło padać.', 'Tutto a un tratto è iniziato a piovere.'),
      ex('p27-6', 'fill_blank', '____, sono andata al museo. (no więc)', 'Allora'),
    ],
    finalConversation: conv('c-day27', 'Opowieść z dnia', 'Twoja gospodyni chce usłyszeć historię.', '📖', undefined, [
      npc('cd27-1', 'Raccontami: cos\'hai fatto oggi?', 'Opowiedz: co dziś robiłaś?'),
      uType('cd27-2', 'Powiedz: poszłam do Duomo, potem zjadłam pizzę, potem wróciłam:', 'Sono andata al Duomo, poi ho mangiato la pizza, dopo sono tornata.'),
      npc('cd27-3', 'Che bella giornata!', 'Co za fajny dzień!'),
      uOpts('cd27-4', 'Powiedz że tak, ale jesteś zmęczona:', [
        { italian: 'Sì, ma sono molto stanca.', polish: 'Tak, ale jestem bardzo zmęczona.', correct: true },
        { italian: 'Posso pagare?', polish: 'Mogę zapłacić?', correct: false },
        { italian: 'Quanto costa?', polish: 'Ile kosztuje?', correct: false },
      ]),
    ]),
    bonusConversations: [
      conv('c-day27b', 'Opowieść o przygodzie', 'Opowiadasz o niespodziewanym deszczu.', '🌧️', undefined, [
        npc('cd27b-1', 'Cosa è successo ieri?', 'Co się wczoraj stało?'),
        uOpts('cd27b-2', 'Opowiedz o nagłym deszczu:', [
          { italian: 'Allora, ero fuori e tutto a un tratto è piovuto!', polish: 'No więc byłam na zewnątrz i nagle zaczęło padać!', correct: true },
          { italian: 'Ho mangiato la pizza.', polish: 'Zjadłam pizzę.', correct: false },
          { italian: 'Sono andata a casa.', polish: 'Poszłam do domu.', correct: false },
        ]),
        npc('cd27b-3', 'Mamma mia! E poi?', 'Rany! I co potem?'),
        uOpts('cd27b-4', 'Powiedz że potem wróciłaś do hotelu i wreszcie byłaś sucha:', [
          { italian: 'Poi sono corsa in hotel e finalmente ero asciutta!', polish: 'Potem pobiegłam do hotelu i wreszcie byłam sucha!', correct: true },
          { italian: 'Dopo ho dormito.', polish: 'Potem spałam.', correct: false },
          { italian: 'Allora, ho mangiato.', polish: 'No więc, jadłam.', correct: false },
        ]),
        npc('cd27b-5', 'Che avventura!', 'Co za przygoda!'),
      ]),
      conv('c-day27c', 'Historia o znalezieniu miejsca', 'Jak znalazłaś tę cudowną restaurację?', '🍽️', 'menu', [
        npc('cd27c-1', 'Come hai trovato questo ristorante?', 'Jak znalazłaś tę restaurację?'),
        uOpts('cd27c-2', 'Opowiedz historię:', [
          { italian: 'Allora, stavo camminando e poi ho visto questa porta. Finalmente ho deciso di entrare!', polish: 'No więc, szłam i potem zobaczyłam te drzwi. Wreszcie zdecydowałam się wejść!', correct: true },
          { italian: 'Ho cercato su internet.', polish: 'Szukałam w internecie.', correct: false },
          { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
        ]),
        npc('cd27c-3', 'Che bella storia! Era un colpo di fortuna!', 'Co za piękna historia! To był szczęśliwy traf!'),
        uOpts('cd27c-4', 'Powiedz że się cieszysz bo jedzenie jest pyszne:', [
          { italian: 'Sì, e meno male — il cibo è buonissimo!', polish: 'Tak, i całe szczęście — jedzenie jest pyszne!', correct: true },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd27c-5', 'Benvenuta nella nostra famiglia!', 'Witaj w naszej rodzinie!'),
      ]),
    ],
  },

  {
    day: 28, week: 4, city: 'Milano',
    title: 'Recap: Nord Italia',
    goal: 'Połącz wszystko z tygodnia 4 w jeden dialog',
    emoji: '🌌', estimatedMinutes: 14, xpReward: 40,
    grammarTip: 'Bardzo blisko mety! Twój włoski brzmi już naturalnie.',
    vocabulary: [
      v('w28-1', 'incredibile', 'niesamowite'),
      v('w28-2', 'davvero?', 'naprawdę?'),
    ],
    phrases: [
      p('È stato incredibile!', 'To było niesamowite!'),
    ],
    miniDialog: [
      npc('d28-1', 'Com\'è andata Milano?', 'Jak Mediolan?'),
      { id: 'd28-2', speaker: 'user', italian: 'Davvero incredibile!', polish: 'Naprawdę niesamowicie!' },
    ],
    practice: [
      ex('p28-1', 'translation', 'Według mnie Wenecja jest piękna.', 'Secondo me Venezia è bellissima.'),
      ex('p28-2', 'translation', 'Chciałbym tu mieszkać.', 'Vorrei vivere qui.'),
      ex('p28-3', 'multiple_choice', '„Davvero?" znaczy:', 'naprawdę?', { options: ['tak?', 'naprawdę?', 'może?', 'kiedy?'] }),
      ex('p28-4', 'translation', 'To było niesamowite!', 'È stato incredibile!'),
      ex('p28-5', 'fill_blank', "Sono innamorato dell'____! (Włochy)", 'Italia'),
    ],
    finalConversation: conv('c-day28', 'Wieczór z winem', 'Twoja ostatnia rozmowa przed powrotem.', '🍷', undefined, [
      npc('cd28-1', 'Allora, com\'è stata la tua vacanza?', 'No i jak twoje wakacje?'),
      uType('cd28-2', 'Niesamowite, kocham Włochy:', 'Incredibile, adoro l\'Italia.'),
      npc('cd28-3', 'Tornerai?', 'Wrócisz?'),
      uOpts('cd28-4', 'Pewnie, nie mogę się doczekać:', [
        { italian: 'Certo, non vedo l\'ora!', polish: 'Pewnie, nie mogę się doczekać!', correct: true },
        { italian: 'Sono triste.', polish: 'Jestem smutna.', correct: false },
        { italian: 'Mi serve aiuto.', polish: 'Potrzebuję pomocy.', correct: false },
      ]),
      npc('cd28-5', 'In bocca al lupo per il viaggio!', 'Powodzenia w podróży!'),
      uType('cd28-6', 'Odpowiedz „crepi" i dziękuję:', 'Crepi! Grazie mille.'),
    ]),
    bonusConversations: [
      conv('c-day28b', 'Ostatnia noc w Mediolanie', 'Rozmawiasz z barmanem o podróży.', '🍷', undefined, [
        npc('cd28b-1', 'È stata una bella vacanza?', 'Były to piękne wakacje?'),
        uOpts('cd28b-2', 'Powiedz że było niesamowicie:', [
          { italian: 'Davvero incredibile! Non vedo l\'ora di tornare!', polish: 'Naprawdę niesamowicie! Nie mogę się doczekać powrotu!', correct: true },
          { italian: 'Così così.', polish: 'Tak sobie.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd28b-3', 'Quale città ti è piaciuta di più?', 'Które miasto podobało ci się najbardziej?'),
        uOpts('cd28b-4', 'Powiedz że Roma, ale Venezia była romantyczna:', [
          { italian: 'Secondo me Roma, ma Venezia era più romantica.', polish: 'Według mnie Rzym, ale Wenecja była bardziej romantyczna.', correct: true },
          { italian: 'Tutta uguale.', polish: 'Wszystko tak samo.', correct: false },
          { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
        ]),
        npc('cd28b-5', 'Hai ragione! Benvenuta sempre in Italia!', 'Masz rację! Zawsze witaj w Italii!'),
      ]),
      conv('c-day28c', 'Wspomnienia tygodnia', 'Piszesz w dzienniku — rozmawiasz z sobą.', '📖', undefined, [
        npc('cd28c-1', 'Allora, com\'è stato il Nord Italia?', 'No więc jak było w północnych Włoszech?'),
        uOpts('cd28c-2', 'Podsumuj tygień:', [
          { italian: 'È stato incredibile. Ho imparato tanto e mi sono divertita moltissimo.', polish: 'Było niesamowicie. Dużo się nauczyłam i świetnie się bawiłam.', correct: true },
          { italian: 'Sono stanca.', polish: 'Jestem zmęczona.', correct: false },
          { italian: 'Vorrei dormire.', polish: 'Chciałabym spać.', correct: false },
        ]),
        npc('cd28c-3', 'Tornerai?', 'Wrócisz?'),
        uOpts('cd28c-4', 'Powiedz że zdecydowanie tak:', [
          { italian: 'Certo! Non vedo l\'ora!', polish: 'Oczywiście! Nie mogę się doczekać!', correct: true },
          { italian: 'Forse no.', polish: 'Może nie.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd28c-5', 'L\'Italia ti aspetta sempre!', 'Italia zawsze na ciebie czeka!'),
      ]),
    ],
  },

  // ═══════════════════════════════════════════════════════
  // ⭐ TYDZIEŃ 5 — TUTTO BENE!
  // ═══════════════════════════════════════════════════════
  {
    day: 29, week: 5, city: 'Roma',
    title: 'Free talk: kelnerka',
    goal: 'Pełna rozmowa w restauracji bez ściągi',
    heroImage: 'menu', emoji: '🍝', estimatedMinutes: 15, xpReward: 50,
    grammarTip: 'Już niewiele słownictwa, więcej praktyki!',
    vocabulary: [
      v('w29-1', 'una bottiglia', 'butelka'),
      v('w29-2', 'rosso / bianco', 'czerwone / białe (wino)'),
    ],
    phrases: [
      p('Una bottiglia di vino rosso, per favore.', 'Butelka czerwonego wina, proszę.'),
    ],
    miniDialog: [
      npc('d29-1', 'Buonasera, qualcosa da bere?', 'Dobry wieczór, coś do picia?'),
      { id: 'd29-2', speaker: 'user', italian: 'Una bottiglia di vino rosso, per favore.', polish: 'Butelka czerwonego wina, proszę.' },
    ],
    practice: [
      ex('p29-1', 'translation', 'Co pan poleca?', 'Cosa mi consiglia?'),
      ex('p29-2', 'translation', 'Rachunek proszę.', 'Il conto, per favore.'),
      ex('p29-3', 'translation', 'Butelka białego wina, proszę.', 'Una bottiglia di vino bianco, per favore.'),
      ex('p29-4', 'fill_blank', 'Una ____ di vino rosso, per favore. (butelka)', 'bottiglia'),
      ex('p29-5', 'multiple_choice', '„Vino rosso" to:', 'czerwone wino', { options: ['białe wino', 'czerwone wino', 'piwo', 'sok'] }),
    ],
    finalConversation: conv('c-day29', 'Pełna kolacja', 'Wszystko co umiesz — w jednym dialogu.', '🍝', 'menu', [
      npc('cd29-1', 'Buonasera, benvenuti. Avete prenotato?', 'Dobry wieczór, witamy. Mieliście rezerwację?'),
      uType('cd29-2', 'Tak, na nazwisko Nowak, dla dwóch:', 'Sì, a nome Nowak, per due.'),
      npc('cd29-3', 'Perfetto. Ecco il menu. Da bere?', 'Świetnie. Oto menu. Do picia?'),
      uType('cd29-4', 'Butelka czerwonego wina i wodę:', 'Una bottiglia di vino rosso e un\'acqua.'),
      npc('cd29-5', 'E da mangiare? Cosa volete?', 'A do jedzenia? Co chcecie?'),
      uOpts('cd29-6', 'Zapytaj co poleca:', [
        { italian: 'Cosa ci consiglia stasera?', polish: 'Co dziś pan/pani poleca?', correct: true },
        { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
      ]),
      npc('cd29-7', 'Le tagliatelle al ragù sono ottime.', 'Tagliatelle al ragù są świetne.'),
      uOpts('cd29-8', 'Zamów to:', [
        { italian: 'Perfetto, due tagliatelle.', polish: 'Świetnie, dwa razy tagliatelle.', correct: true },
        { italian: 'Non mi piace.', polish: 'Nie lubię.', correct: false },
        { italian: 'Sono stanca.', polish: 'Jestem zmęczona.', correct: false },
      ]),
      npc('cd29-9', 'Ottima scelta! Buon appetito!', 'Świetny wybór! Smacznego!'),
    ]),
    bonusConversations: [
      conv('c-day29b', 'Kelner poleca wino', 'Pytasz o wino do kolacji.', '🍷', 'menu', [
        npc('cd29b-1', 'Vuole il vino?', 'Chce pan/pani wino?'),
        uOpts('cd29b-2', 'Zapytaj co polecają:', [
          { italian: 'Cosa mi consiglia, rosso o bianco?', polish: 'Co mi pan/pani poleca, czerwone czy białe?', correct: true },
          { italian: 'Il conto, per favore.', polish: 'Rachunek, proszę.', correct: false },
          { italian: 'Buonanotte.', polish: 'Dobranoc.', correct: false },
        ]),
        npc('cd29b-3', 'Con la pasta suggerisco il rosso.', 'Do makaronu polecam czerwone.'),
        uOpts('cd29b-4', 'Zamów butelkę czerwonego:', [
          { italian: 'Una bottiglia di vino rosso, grazie!', polish: 'Butelkę czerwonego wina, dziękuję!', correct: true },
          { italian: 'Un\'acqua.', polish: 'Woda.', correct: false },
          { italian: 'No, grazie.', polish: 'Nie, dziękuję.', correct: false },
        ]),
        npc('cd29b-5', 'Ottima scelta! Subito!', 'Świetny wybór! Już!'),
      ]),
      conv('c-day29c', 'Rozmowa z sąsiadem przy stoliku', 'Wdajesz się w rozmowę z Włochem.', '🇮🇹', 'menu', [
        npc('cd29c-1', 'Buonasera! È la prima volta in questo ristorante?', 'Dobry wieczór! Pierwszy raz w tej restauracji?'),
        uOpts('cd29c-2', 'Potwierdź i powiedz że polecił ci znajomy:', [
          { italian: 'Sì, un amico me l\'ha consigliata.', polish: 'Tak, polecił mi znajomy.', correct: true },
          { italian: 'No, ci vengo sempre.', polish: 'Nie, zawsze tu przychodzę.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
        npc('cd29c-3', 'Ottimo! La pasta qui è buonissima.', 'Świetnie! Makaron tutaj jest pyszny.'),
        uOpts('cd29c-4', 'Powiedz że właśnie to zamówiłaś:', [
          { italian: 'Davvero? Ho ordinato proprio la pasta!', polish: 'Naprawdę? Właśnie zamówiłam makaron!', correct: true },
          { italian: 'Preferisco il pesce.', polish: 'Wolę ryby.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd29c-5', 'Ottima scelta! Buon appetito!', 'Świetny wybór! Smacznego!'),
      ]),
    ],
  },

  {
    day: 30, week: 5, city: 'Roma',
    title: 'Diploma di italiano!',
    goal: 'Twoja pierwsza w pełni swobodna rozmowa po włosku 🎓',
    heroImage: 'journal', emoji: '🎓', estimatedMinutes: 15, xpReward: 100,
    grammarTip: '30 dni temu nie wiedziałeś jak powiedzieć „dzień dobry". Spójrz teraz.',
    vocabulary: [
      v('w30-1', 'congratulazioni!', 'gratulacje!'),
      v('w30-2', 'ce l\'ho fatta!', 'udało mi się!'),
    ],
    phrases: [
      p('Ce l\'ho fatta!', 'Udało mi się!'),
      p('Parlo italiano!', 'Mówię po włosku!'),
    ],
    miniDialog: [
      npc('d30-1', 'Congratulazioni! Hai finito i 30 giorni!', 'Gratulacje! Skończyłeś 30 dni!'),
      { id: 'd30-2', speaker: 'user', italian: 'Grazie, ce l\'ho fatta!', polish: 'Dzięki, udało mi się!' },
    ],
    practice: [
      ex('p30-1', 'translation', 'Mówię po włosku!', 'Parlo italiano!'),
      ex('p30-2', 'translation', 'Gratulacje!', 'Congratulazioni!'),
      ex('p30-3', 'fill_blank', "Ce l'ho ____! (udało mi się)", 'fatta'),
      ex('p30-4', 'multiple_choice', '„Parlo italiano!" znaczy:', 'Mówię po włosku!', { options: ['Uczę się włoskiego!', 'Mówię po włosku!', 'Lubię włoski!', 'Rozumiem włoski!'] }),
    ],
    finalConversation: conv('c-day30', 'Twoja włoska rozmowa', 'Bez podpowiedzi. To jest twój moment.', '🎓', 'journal', [
      npc('cd30-1', 'Allora, raccontami: come hai imparato l\'italiano?', 'No to opowiedz: jak nauczyłaś się włoskiego?'),
      uType('cd30-2', 'Powiedz: trzydzieści dni z aplikacją Parla Italiano:', 'Trenta giorni con l\'app Parla Italiano.'),
      npc('cd30-3', 'Incredibile! E ora cosa farai?', 'Niesamowite! I co teraz?'),
      uType('cd30-4', 'Powiedz: wrócę do Włoch („tornerò in Italia"):', 'Tornerò in Italia!'),
      npc('cd30-5', 'Bravissima! In bocca al lupo per tutto!', 'Brawo! Powodzenia we wszystkim!'),
      uType('cd30-6', 'Odpowiedz „crepi" i podziękuj za 30 dni:', 'Crepi! Grazie per questi trenta giorni.'),
      npc('cd30-7', 'Adesso parli italiano. Davvero. 🎓', 'Teraz mówisz po włosku. Naprawdę. 🎓'),
    ]),
    bonusConversations: [
      conv('c-day30b', 'Rozmowa z kelnerem — pełna swoboda', 'Ostatnia kolacja. Bez podpowiedzi.', '🍝', 'menu', [
        npc('cd30b-1', 'Benvenuta! È la sua ultima serata a Roma?', 'Witamy! Ostatni wieczór w Rzymie?'),
        uOpts('cd30b-2', 'Potwierdź i powiedz że jest cudowny:', [
          { italian: 'Sì, purtroppo. Ma è stata una serata bellissima!', polish: 'Tak, niestety. Ale to był piękny wieczór!', correct: true },
          { italian: 'No, resto ancora.', polish: 'Nie, zostaję jeszcze.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd30b-3', 'Tornerà?', 'Wróci pani?'),
        uOpts('cd30b-4', 'Powiedz że na pewno — nie możesz się doczekać:', [
          { italian: 'Certamente! Non vedo l\'ora!', polish: 'Oczywiście! Nie mogę się doczekać!', correct: true },
          { italian: 'Forse no.', polish: 'Może nie.', correct: false },
          { italian: 'Non lo so.', polish: 'Nie wiem.', correct: false },
        ]),
        npc('cd30b-5', 'L\'Italia ti aspetta! Arrivederci e in bocca al lupo!', 'Italia na ciebie czeka! Do widzenia i powodzenia!'),
        uOpts('cd30b-6', 'Odpowiedz i podziękuj:', [
          { italian: 'Crepi! Grazie per tutto. Ce l\'ho fatta!', polish: 'Dzięki! Dziękuję za wszystko. Udało mi się!', correct: true },
          { italian: 'Mi dispiace, arrivederci.', polish: 'Przykro mi, do widzenia.', correct: false },
          { italian: 'Non capisco.', polish: 'Nie rozumiem.', correct: false },
        ]),
      ]),
      conv('c-day30c', 'Zadzwoń do rodziny', 'Dzwonisz do domu i opowiadasz o podróży.', '📞', 'journal', [
        npc('cd30c-1', 'Pronto? Sei tu? Come stai?', 'Halo? To ty? Jak się masz?'),
        uOpts('cd30c-2', 'Odpowiedz że świetnie:', [
          { italian: 'Sto benissimo! Ce l\'ho fatta — parlo italiano!', polish: 'Świetnie! Udało mi się — mówię po włosku!', correct: true },
          { italian: 'Così così.', polish: 'Tak sobie.', correct: false },
          { italian: 'Sono stanca.', polish: 'Jestem zmęczona.', correct: false },
        ]),
        npc('cd30c-3', 'Incredibile! Congratulazioni!', 'Niesamowite! Gratulacje!'),
        uOpts('cd30c-4', 'Podziękuj i powiedz że wracasz:', [
          { italian: 'Grazie! Torno domani. Non vedo l\'ora!', polish: 'Dziękuję! Wracam jutro. Nie mogę się doczekać!', correct: true },
          { italian: 'Sono triste.', polish: 'Jestem smutna.', correct: false },
          { italian: 'Mi dispiace.', polish: 'Przykro mi.', correct: false },
        ]),
        npc('cd30c-5', 'A presto! Ti vogliamo bene!', 'Do zobaczenia! Kochamy cię!'),
      ]),
    ],
  },
];

export const getDayByNumber = (n: number): JourneyDay | undefined =>
  JOURNEY_DAYS.find((d) => d.day === n);

export const getDaysByWeek = (week: number): JourneyDay[] =>
  JOURNEY_DAYS.filter((d) => d.week === week);

export const TOTAL_DAYS = JOURNEY_DAYS.length; // 30

export const WEEKS = [
  { number: 1, title: 'Roma', emoji: '🏛️', subtitle: 'Pierwsze kroki', city: 'Roma' as const },
  { number: 2, title: 'Costiera Amalfitana', emoji: '🌊', subtitle: 'Jedzenie i podróż', city: 'Amalfi' as const },
  { number: 3, title: 'Firenze', emoji: '🎨', subtitle: 'Codzienność po włosku', city: 'Firenze' as const },
  { number: 4, title: 'Venezia & Milano', emoji: '🚣', subtitle: 'Płynność i opinie', city: 'Venezia' as const },
  { number: 5, title: 'Tutto bene!', emoji: '🎓', subtitle: 'Twój włoski', city: 'Roma' as const },
];
