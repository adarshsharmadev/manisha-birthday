# A Little Birthday Wonderland 🎀

A dreamy, pastel-pink, mobile-first interactive birthday surprise website crafted for **Manisha** with Next.js App Router, TypeScript, Tailwind CSS, Motion for React, and Canvas particle effects.

## Features

- **7 Interactive Scenes** with controlled state navigation and smooth transitions:
  1. **Welcome to Wonderland** — Fluffy clouds, floating balloons, glowing heart, and recurring teddy bear companion.
  2. **A Little Surprise** — 3D animated pink envelope with golden wax seal and emerging letter.
  3. **The Big Birthday Reveal** — Suspense sky, golden-white light burst, Canvas confetti & fireworks, balloons, and glowing birthday typography.
  4. **Interactive Birthday Cake** — 3-layer pastel cake with 5 flickering golden candles you can blow out with smoke, stars, and a wish reveal.
  5. **Our Little Memories** — Romantic Polaroid scrapbook with touch swipe gestures, tap-to-expand lightbox, and all 13 optimized photos.
  6. **A Letter From My Heart** — Pink stationery letter with typewriter effect, floating rose petals, handwritten signature, and a **Secret Heart Lock** modal.
  7. **One Last Surprise** — Pastel starry sky with a heart-shaped constellation, full-screen hug explosion, an interactive **Hidden Gift Box**, and full replay support.
- **Persistent Floating Music Player** — Plays your custom MP3 file seamlessly across scenes (and gracefully falls back to a dreamy built-in Web Audio music-box "Happy Birthday" lullaby if no MP3 file is present).
- **Optional Birthday Countdown** — Can display a countdown screen before her birthday and automatically unlock the surprise on the day.

---

## 1. Installation

```bash
npm install
```

## 2. Development Commands

```bash
# Start local development server
npm run dev

# Run ESLint
npm run lint

# Run TypeScript type checks
npm run typecheck

# Run Playwright E2E browser tests
npm run test:e2e

# Build for production
npm run build
```

## 3. How to Change Her Name

Open `src/config/birthday.ts` and update:

```ts
girlfriendName: "Manisha",
senderName: "Yours Always",
```

## 4. How to Add Photographs

1. Place your `.jpg`, `.png`, or `.webp` photos inside `public/images/memories/`.
2. Add an entry to the `photographs` array in `src/config/birthday.ts`:

```ts
{
  id: "photo-14",
  src: "/images/memories/photo-14.jpg",
  caption: "Your sweet caption ❤️",
  date: "Special Day",
  description: "Optional note shown when the photo is expanded.",
}
```

## 5. How to Edit Captions

Edit the `caption`, `date`, and `description` fields for each photo inside `src/config/birthday.ts`.

## 6. How to Change Birthday Messages, Secret Note & Gift Box

All text content lives in `src/config/birthday.ts`:
- `revealHeadline`, `revealSubheadline`, `revealPersonalGreeting`
- `loveLetter`
- `finalQuote`, `finalMessage`
- `secretMessage` (prompt, hint, `acceptedAnswers`, and hidden note)
- `giftBox` (label, title, message, and footer note)
- `countdown` (set `enabled: true` and `targetDate` to an ISO date string to show a countdown before her birthday)

## 7. How to Replace Music

1. Place your MP3 audio file at `public/music/birthday-song.mp3` (or update `backgroundMusic` in `src/config/birthday.ts` to match your filename).
2. If no MP3 file is provided, the app automatically plays a gentle built-in music-box "Happy Birthday" melody on user interaction.

## 8. How to Deploy on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default Next.js build settings (`npm run build`).
4. Click **Deploy** — Vercel will publish your birthday wonderland with a live HTTPS URL ready to share with Manisha!
