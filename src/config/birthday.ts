export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  date?: string;
  description?: string;
}

export interface SecretMessageConfig {
  enabled: boolean;
  prompt: string;
  hint: string;
  acceptedAnswers: string[];
  title: string;
  message: string;
}

export interface CountdownConfig {
  enabled: boolean;
  /** ISO date string, e.g. "2026-12-27T00:00:00+05:30" */
  targetDate: string;
  title: string;
  subtitle: string;
}

export interface GiftBoxConfig {
  label: string;
  title: string;
  message: string;
  footerNote: string;
}

export interface BirthdayConfig {
  girlfriendName: string;
  senderName: string;
  birthdayDate: string;
  birthdayMessage: string;
  revealHeadline: string;
  revealSubheadline: string;
  revealPersonalGreeting: string;
  backgroundMusic: string;
  photographs: MemoryPhoto[];
  photographCaptions: string[];
  loveLetter: string;
  finalMessage: string;
  finalQuote: string;
  countdown: CountdownConfig;
  secretMessage: SecretMessageConfig;
  giftBox: GiftBoxConfig;
}

const photographs: MemoryPhoto[] = [
  {
    id: "photo-1",
    src: "/images/memories/photo-1.jpg",
    caption: "One of my favourite memories ❤️",
    date: "A Golden Moment",
    description: "The way your smile lights up everything around you.",
  },
  {
    id: "photo-2",
    src: "/images/memories/photo-2.jpg",
    caption: "A day I will always remember ✨",
    date: "Sweet Memories",
    description: "Every second with you feels like magic.",
  },
  {
    id: "photo-3",
    src: "/images/memories/photo-3.jpg",
    caption: "My favourite smile in the whole world 💕",
    date: "Pure Joy",
    description: "I could look at this smile forever, Manisha.",
  },
  {
    id: "photo-4",
    src: "/images/memories/photo-4.jpg",
    caption: "Captured happiness 🌸",
    date: "Together",
    description: "You make ordinary days feel extraordinary.",
  },
  {
    id: "photo-5",
    src: "/images/memories/photo-5.jpg",
    caption: "So effortlessly gorgeous 🎀",
    date: "Dreamy Day",
    description: "Still can't believe how lucky I am to have you.",
  },
  {
    id: "photo-6",
    src: "/images/memories/photo-6.jpg",
    caption: "Sunshine in human form ☀️",
    date: "Warmest Vibes",
    description: "You bring warmth everywhere you go.",
  },
  {
    id: "photo-7",
    src: "/images/memories/photo-7.jpg",
    caption: "A little piece of heaven 💖",
    date: "Cherished",
    description: "My heart skips a beat every single time.",
  },
  {
    id: "photo-8",
    src: "/images/memories/photo-8.jpg",
    caption: "Prettier than all the stars ✨",
    date: "Starlight",
    description: "You shine brighter than anything in the sky.",
  },
  {
    id: "photo-9",
    src: "/images/memories/photo-9.jpg",
    caption: "Moments I keep closest to my heart 💌",
    date: "Keepsake",
    description: "Every laugh we share is my favourite song.",
  },
  {
    id: "photo-10",
    src: "/images/memories/photo-10.jpg",
    caption: "Simply unforgettable 🌷",
    date: "Always",
    description: "Here's to a million more memories just like this.",
  },
  {
    id: "photo-11",
    src: "/images/memories/photo-11.jpg",
    caption: "My cutie pie forever 🧸",
    date: "Sweetest Snap",
    description: "Cutest person on the entire planet, no debate.",
  },
  {
    id: "photo-12",
    src: "/images/memories/photo-12.jpg",
    caption: "You are my happy place 💗",
    date: "With Love",
    description: "Wherever you are is where I want to be.",
  },
  {
    id: "photo-13",
    src: "/images/memories/photo-13.jpg",
    caption: "Forever my favourite person ❤️",
    date: "Always & Forever",
    description: "Happy Birthday, my dearest Manisha!",
  },
  {
    id: "photo-14",
    src: "/images/memories/photo-14.jpg",
    caption: "Where our story shines brightest 💫",
    date: "Together",
    description: "In every crowd, my eyes always find you first, Manisha ❤️",
  },
];

export const birthdayConfig: BirthdayConfig = {
  girlfriendName: "Manisha",
  senderName: "Yours Always",
  birthdayDate: "Today",

  birthdayMessage: "Happy Birthday to my favourite person, Manisha! ❤️",
  revealHeadline: "HAPPY BIRTHDAY!",
  revealSubheadline: "MY BEAUTIFUL MANISHA ❤️",
  revealPersonalGreeting:
    "Today is all about YOU! You deserve all the happiness in this world.",

  backgroundMusic: "/music/birthday-song.mp3",

  photographs,
  photographCaptions: photographs.map((p) => p.caption),

  loveLetter: `My dearest Manisha,

Today is all about you — the brightest light in my life and the sweetest soul I have ever known.

From your adorable smile to the little moments we share, you turn every single day into something magical. I am endlessly grateful for your kindness, your laughter, and the love you bring into my world.

On your special day, I wish you a lifetime of joy, dreamy adventures, and every single wish your heart holds coming true.

Happy Birthday, my beautiful girl! ❤️`,

  finalQuote:
    "If I could choose one person to make countless beautiful memories with, it would always be you.",

  finalMessage:
    "Happy Birthday, Manisha! You will always be my favourite person, today and every day after. ❤️",

  countdown: {
    enabled: false,
    targetDate: "2026-12-27T00:00:00+05:30",
    title: "Your Special Day Is Almost Here 💕",
    subtitle: "Something magical is waiting just for you, Manisha...",
  },

  secretMessage: {
    enabled: true,
    prompt: "Enter our secret word or your lovely name to unlock a hidden note",
    hint: "Hint: Type 'manisha' or 'love'",
    acceptedAnswers: ["manisha", "love", "forever", "birthday"],
    title: "A Secret Just Between Us 💌",
    message:
      "Pssst... Manisha, no matter how many birthdays pass, you will always be the best thing that ever happened to me. Thank you for being YOU. I love you more than words can ever say! 💖✨",
  },

  giftBox: {
    label: "Tap Your Hidden Gift 🎁",
    title: "One Final Little Wish For You ✨",
    message:
      "Inside this little pink box is an unlimited supply of warm hugs, forehead kisses, late-night talks, and endless love — redeemable anytime, forever. Happy Birthday, Manisha! 🎀💖",
    footerNote: "Made with all my heart, just for you.",
  },
};
