import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { links, person } from "@/lib/constants";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(person.siteUrl),

  title: "Book a Free 30-Minute Call",

  description:
    "A quick 30-minute call to discuss your project, ideas, and how we can work together.",

  openGraph: {
    title: "Book a Free 30-Minute Call",
    description:
      "A quick 30-minute call to discuss your project, ideas, and how we can work together.",
    type: "website",
    images: [
      {
        url: `${person.siteUrl}${links.ogImage}`,
        width: 1600,
        height: 900,
        alt: "30-Minute Meeting",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Book a Free 30-Minute Call",
    description:
      "A quick 30-minute call to discuss your project, ideas, and how we can work together.",
    images: [`${person.siteUrl}${links.ogImage}`],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${fraunces.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full bg-paper font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
