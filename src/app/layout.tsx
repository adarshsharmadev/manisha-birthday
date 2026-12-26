import type { Metadata, Viewport } from "next";
import { birthdayConfig } from "@/config/birthday";
import "./globals.css";

const siteTitle = `A Little Birthday Wonderland for ${birthdayConfig.girlfriendName} 🎀✨`;
const siteDescription = `Happy Birthday, ${birthdayConfig.girlfriendName}! Tap to open your dreamy pastel-pink surprise filled with wishes, our favourite memories, a love letter, and a hidden gift made just for you. 💖🎂`;

export const metadata: Metadata = {
  metadataBase: new URL("https://manisha-birthday-ia3p.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: `Birthday Wonderland for ${birthdayConfig.girlfriendName}`,
    type: "website",
    images: [
      {
        url: "/images/og-birthday.jpg",
        width: 1200,
        height: 630,
        alt: `A dreamy pastel-pink birthday wonderland surprise for ${birthdayConfig.girlfriendName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/og-birthday.jpg"],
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
