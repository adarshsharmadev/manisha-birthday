import type { Metadata, Viewport } from "next";
import { birthdayConfig } from "@/config/birthday";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Playfair+Display:wght@600;700;800&family=Quicksand:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-pink-200 selection:text-rose-900">
        {children}
      </body>
    </html>
  );
}
