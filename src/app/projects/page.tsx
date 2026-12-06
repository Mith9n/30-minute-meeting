import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Folder, Sparkles } from "lucide-react";
import BackgroundGlow from "@/components/BackgroundGlow";
import ConsultBanner from "@/components/ConsultBanner";
import DockNav from "@/components/DockNav";
import MobileMenu from "@/components/MobileMenu";
import ProjectFilter from "@/components/ProjectFilter";
import ResumeButton from "@/components/ResumeButton";
import { links, person } from "@/lib/constants";
import { projects } from "@/lib/projects";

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
        width: 1200,
        height: 627,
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
    <span className="mx-1 inline-flex size-8 translate-y-[-2px] items-center justify-center rounded-xl border border-white/10 bg-surface align-middle shadow-[0_0_18px_rgba(166,36,245,0.14)] sm:size-10 md:size-11">
      {children}
    </span>
  );
}

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden pb-32 md:pb-20">
      <BackgroundGlow />
      <DockNav />
      <MobileMenu />
      <ResumeButton withTalk />

      <div className="relative z-10 mx-auto flex w-full max-w-[1160px] flex-col px-5 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase sm:text-[11px]">
          Projects · {String(projects.length).padStart(2, "0")}
        </p>

        <h1 className="font-display mt-4 max-w-[900px] text-[32px] leading-[1.12] font-medium tracking-tight text-white sm:text-5xl md:text-[62px]">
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
