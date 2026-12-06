import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { person } from "@/lib/constants";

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
  metadataBase: new URL("https://30-minute-meeting.vercel.app/30-min"),

  title: "Book a Free 30-Minute Call",

  description:
    "A quick 30-minute call to discuss your project, ideas, and how we can work together.",

  openGraph: {
    title: "Book a Free 30-Minute Call",
    description:
      "A quick 30-minute call to discuss your project, ideas, and how we can work together.",
    url: "https://30-minute-meeting.vercel.app/30-min",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${fraunces.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full bg-page font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
