/**
 * Everything personal lives in this file. Edit the placeholders to make the surprise yours.
 * Nothing here is written on your behalf: lines that say "add" or "replace" are waiting for your words.
 */

type Question = { id: string; prompt: string; options: string[] };
type Memory = { src: string; caption: string };
type Song = { title: string; artist: string; src: string };

export const personal = {
  recipientName: "Nancy",
  senderName: "Phool Dani",
  petName: "my dearest",
  newYear: 2027,
  /** Midnight in India (+05:30), the same moment on every device. */
  countdownTarget: "2027-01-01T00:00:00+05:30",
  /** Paste your Formspree form link here to receive her answers. */
  submitUrl: "",
  invitation: {
    eyebrow: "A private invitation",
    whisper: "something is waiting for you",
    hint: "Tap the seal to open",
    message: "You are warmly invited to a little New Year surprise, made only for you.",
  },
  welcomeLine:
    "Before the clock strikes midnight, there is a little world waiting just for you — a few questions, a gallery, a letter, a song and a wish.",
  finale: {
    greeting: "Happy New Year",
    message:
      "Your New Year message goes here. Replace this line with the wish you want her to read at midnight.",
    closing: "Yours, always",
  },
} as const;

/** Questions have no right or wrong answer; change the wording and options freely. */
export const questions: Question[] = [
  {
    id: "evening",
    prompt: "What does a perfect evening together look like?",
    options: ["A quiet night in", "A long walk and longer talks", "Dinner somewhere new", "Dancing in the kitchen"],
  },
  {
    id: "gesture",
    prompt: "Which little gesture means the most to you?",
    options: ["A handwritten note", "An unexpected hug", "A good-morning message", "Being truly listened to"],
  },
  {
    id: "midnight",
    prompt: "Where would you love to welcome the New Year?",
    options: ["Under the fireworks", "Cosy at home", "By the sea", "Anywhere, as long as it is together"],
  },
  {
    id: "more",
    prompt: "What should we do more of next year?",
    options: ["Travel somewhere new", "Slow mornings", "Laugh until it hurts", "Try things we have never tried"],
  },
  {
    id: "promise",
    prompt: "Pick a promise for the year ahead.",
    options: ["More adventures", "More time together", "More little surprises", "More dancing"],
  },
];

/** Add a photo link in `src`, then set its caption. Empty `src` shows an elegant placeholder. */
export const memories: Memory[] = [
  { src: "/images/memory-1.jpg", caption: "YOUNG.MESSY.ALIVE" },
  { src: "/images/memory-2.jpg", caption: "Long chats near a lake" },
  { src: "/images/memory-3.jpg", caption: "Start of 2026" },
  { src: "/images/memory-4.jpg", caption: "Pizza time" },
  { src: "/images/memory-5.jpg", caption: "mussoorie time" },
  { src: "/images/memory-6.jpg", caption: "movie again" },
];

/** The greeting, paragraphs, and closing appear on the letter page. */
export const letter = {
  greeting: "Hey love❤️",
  paragraphs: [
    "As this year comes to an end, I just want to thank you for being such a special part of my life. Thank you for your every smile, laugh, and every little moment, even the silly fights that somehow became memories. Thank you for listening to me, standing by my side, supporting me.",
    "I know things weren't perfect, but it is what it is. I know I'm not best at expressing myself or saying things that hurt me or things that hurt you. I know that sometimes it's been very difficult for you too, but I still appreciate that: things that you do, and even the ones you probably don't realize.",
    "This year gave us some beautiful memories, like where we went from where it all started. I was in some other place. I came to you. We met again. Everything has changed this year. A year full of chaos, but at the end, I hope everything is fine. We are still in a fight, I know that, but hopefully everything comes to an end in a good way, or maybe a way which helps us to leave.",
    "This year has given us many memories: beautiful, difficult, a lot of ups and downs, but let's see where it ends. I hope the coming year brings us more happiness, adventure, and more silly memories, more fun nights, fun elements. At the end, I want everything to be okay, because I counted on this relationship.",
    "Thank you for being you. I'm really grateful to have you in my life. Let's go to 2027 together, and let's try again. Just that: let's try again. Hope everything comes to a beautiful end.",
    "I love you❤️",
  ],
  closing: "Forever yours,",
};

/** Paste a YouTube link or an audio file link in `src` to change the song. Leave it empty to show "no song yet". */
export const song: Song = {
  title: "Tere Aas Paas Din Saara",
  artist: "Aasa Singh, Hansika Pareek · Gutar Gu",
  src: "https://youtu.be/d5-A78gt7xk?si=8v8Tn7J-UaDzyyCE",
};

export const chapters = [
  {
    to: "/",
    numeral: "I",
    title: "Invitation",
    whisper: "something is waiting for you",
    blurb: "A sealed envelope, addressed to you.",
  },
  {
    to: "/welcome",
    numeral: "II",
    title: "Welcome",
    whisper: "hello, my love",
    blurb: "Where your surprise begins.",
  },
  {
    to: "/questions",
    numeral: "III",
    title: "Our Questions",
    whisper: "tell me what you think",
    blurb: "Five little questions about the two of us.",
  },
  {
    to: "/memories",
    numeral: "IV",
    title: "Memories",
    whisper: "every moment, kept",
    blurb: "A gallery of the days worth keeping.",
  },
  {
    to: "/letter",
    numeral: "V",
    title: "The Letter",
    whisper: "words only for you",
    blurb: "A letter, written by hand.",
  },
  {
    to: "/music",
    numeral: "VI",
    title: "Our Song",
    whisper: "press play, close your eyes",
    blurb: "A melody to keep you company.",
  },
  {
    to: "/finale",
    numeral: "VII",
    title: "Midnight",
    whisper: "to us, and to next year",
    blurb: "A New Year wish, saved for last.",
  },
] as const;

export type Chapter = (typeof chapters)[number];
