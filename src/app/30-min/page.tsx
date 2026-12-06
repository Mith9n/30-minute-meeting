import type { Metadata } from "next";
import BackgroundGlow from "@/components/BackgroundGlow";
import BookingCard from "@/components/BookingCard";
import DockNav from "@/components/DockNav";
import MobileMenu from "@/components/MobileMenu";
import Hero from "@/components/Hero";
import ResumeButton from "@/components/ResumeButton";
import { bookingPage, links, person } from "@/lib/constants";

export const metadata: Metadata = {
  title: bookingPage.seoTitle,
  description: bookingPage.seoDescription,
  keywords: [...bookingPage.seoKeywords],
  robots: { index: true, follow: true },
  alternates: { canonical: links.booking },
  openGraph: {
    title: bookingPage.seoTitle,
    description: bookingPage.seoDescription,
    type: "website",
    url: `${person.siteUrl}${links.booking}`,
    siteName: person.name,
    images: [
      {
        url: links.ogImage,
        width: 1200,
        height: 627,
        alt: bookingPage.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: bookingPage.seoTitle,
    description: bookingPage.seoDescription,
    images: [links.ogImage],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: person.siteUrl,
  image: `${person.siteUrl}${links.avatar}`,
  jobTitle: person.role,
  sameAs: [links.github, links.linkedin, links.telegram],
};

export default function BookingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden pb-32 md:pb-20">
      <BackgroundGlow />
      <DockNav />
      <MobileMenu />
      <ResumeButton />

      <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-col items-center px-4 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        <Hero />
        <BookingCard />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </main>
  );
}
