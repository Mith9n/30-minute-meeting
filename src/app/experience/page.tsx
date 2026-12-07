import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import ConsultBanner from "@/components/ConsultBanner";
import DockNav from "@/components/DockNav";
import MobileMenu from "@/components/MobileMenu";
import ResumeButton from "@/components/ResumeButton";
import { experience, homePage, links, person } from "@/lib/constants";

const seoTitle = "Experience — Maruf Hasan Mithon";
const seoDescription =
  "Work history of Maruf Hasan Mithon — production web applications built end to end with React, Next.js and Node.js.";

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  robots: { index: true, follow: true },
  alternates: { canonical: links.experience },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    type: "website",
    url: `${person.siteUrl}${links.experience}`,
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

export default function ExperiencePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden pb-32 md:pb-20 md:pl-[168px]">
      <DockNav />
      <MobileMenu />
      <ResumeButton withTalk />

      <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col px-5 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        <h1 className="font-display max-w-[820px] text-[30px] leading-[1.12] font-medium tracking-tight text-ink sm:text-[44px] md:text-[56px]">
          {homePage.experienceTitle}{" "}
          <span className="text-accent">{homePage.experienceHighlight}</span>
        </h1>

        <p className="mt-5 max-w-[640px] text-sm leading-relaxed text-muted sm:text-base">
          Production work, newest first — the products I build, the stack behind them and
          what actually shipped.
        </p>

        <div className="mt-9 flex flex-col gap-4">
          {experience.map((job) => (
            <article
              key={`${job.company}-${job.role}`}
              className="rounded-3xl border border-line bg-white p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/30 sm:p-7"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10">
                    <Briefcase
                      className="size-5 text-accent"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-ink sm:text-lg">
                      {job.role}
                    </h2>
                    <p className="text-sm text-muted">{job.company}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-[#f3eff8] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-ink/70 uppercase">
                  {job.current && <span className="size-1.5 rounded-full bg-[#4ade80]" />}
                  {job.period}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink/80">{job.summary}</p>

              <ul className="mt-4 flex flex-col gap-2.5">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted"
                  >
                    <span
                      className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-[#f3eff8] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-ink/80 uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <ConsultBanner />
      </div>
    </main>
  );
}
