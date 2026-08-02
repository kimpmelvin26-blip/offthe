import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://offthesquarecafe.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Off The Square Cafe | Simple. Southern. Soulful. | Marianna, FL",
  description:
    "Off The Square Cafe is downtown Marianna's home for Southern comfort food — golden-fried catfish, homestyle sides, hearty sandwiches, and weekend specials. Now open late Fridays and Saturdays.",
  keywords: [
    "Off The Square Cafe",
    "Marianna FL restaurant",
    "Southern comfort food",
    "fried catfish Marianna",
    "downtown Marianna dining",
  ],
  openGraph: {
    title: "Off The Square Cafe | Simple. Southern. Soulful.",
    description:
      "Southern comfort food in the heart of downtown Marianna. Fried catfish, homestyle sides, sandwiches, and weekend specials — now with late-night hours Fri & Sat.",
    url: siteUrl,
    siteName: "Off The Square Cafe",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "A plate of Southern comfort food at Off The Square Cafe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Off The Square Cafe | Simple. Southern. Soulful.",
    description: "Southern comfort food in the heart of downtown Marianna, FL.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
