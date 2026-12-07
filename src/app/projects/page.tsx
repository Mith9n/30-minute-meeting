import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Folder, Sparkles } from "lucide-react";
import ConsultBanner from "@/components/ConsultBanner";
import DockNav from "@/components/DockNav";
import MobileMenu from "@/components/MobileMenu";
import ProjectFilter from "@/components/ProjectFilter";
import ResumeButton from "@/components/ResumeButton";
import { links, person } from "@/lib/constants";

const seoTitle = "Projects — Maruf Hasan Mithon";
const seoDescription =
  "Selected full-stack, SaaS and e-commerce projects by Maruf Hasan Mithon.";

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  robots: { index: true, follow: true },
  alternates: { canonical: links.projects },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    type: "website",
    url: `${person.siteUrl}${links.projects}`,
    siteName: person.name,
    images: [
      {
        url: links.ogImage,
        width: 1600,
        height: 900,
        alt: seoTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [links.ogImage],
  },
};

function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="mx-1 inline-flex size-8 translate-y-[-2px] items-center justify-center rounded-xl border border-line bg-white align-middle shadow-[0_0_18px_rgba(166,36,245,0.14)] sm:size-10 md:size-11">
      {children}
    </span>
  );
}

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden pb-32 md:pb-20 md:pl-[168px]">
      <DockNav />
      <MobileMenu />
      <ResumeButton withTalk />

      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col px-5 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        <h1 className="font-display max-w-[900px] text-[32px] leading-[1.12] font-medium tracking-tight text-ink sm:text-5xl md:text-[62px]">
          Selected work
          <IconTile>
            <Folder className="size-4 text-accent sm:size-5" strokeWidth={1.75} aria-hidden="true" />
          </IconTile>
          with premium execution
          <IconTile>
            <Sparkles className="size-4 text-accent sm:size-5" strokeWidth={1.75} aria-hidden="true" />
          </IconTile>
          and product clarity.
        </h1>

        <p className="mt-5 max-w-[620px] text-sm leading-relaxed text-muted sm:text-base">
          Real products, shipped end to end — marketplaces, booking systems, real-time
          queues and the APIs behind them.
        </p>

        <ProjectFilter />
        <ConsultBanner />
      </div>
    </main>
  );
}
