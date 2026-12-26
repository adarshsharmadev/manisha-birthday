import type { Metadata, Viewport } from "next";
import { Quicksand, Playfair_Display, Dancing_Script } from "next/font/google";
import { birthdayConfig } from "@/config/birthday";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  title: `Happy Birthday, ${birthdayConfig.girlfriendName}! 🎀`,
  description: `A magical pastel-pink birthday wonderland made with love for ${birthdayConfig.girlfriendName}.`,
  openGraph: {
    title: `Happy Birthday, ${birthdayConfig.girlfriendName}! 🎀`,
    description: `Open your magical birthday surprise, ${birthdayConfig.girlfriendName}! ✨💖`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Happy Birthday, ${birthdayConfig.girlfriendName}! 🎀`,
    description: `A little birthday wonderland made just for ${birthdayConfig.girlfriendName}.`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#FFE4EF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${quicksand.variable} ${playfair.variable} ${dancingScript.variable}`}
    >
      <body className="antialiased selection:bg-pink-200 selection:text-rose-900">
        {children}
      </body>
    </html>
  );
}
