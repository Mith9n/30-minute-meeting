import type { Metadata } from "next";
import { Award, GraduationCap } from "lucide-react";
import ConsultBanner from "@/components/ConsultBanner";
import DockNav from "@/components/DockNav";
import MobileMenu from "@/components/MobileMenu";
import ResumeButton from "@/components/ResumeButton";
import {
  achievements,
  education,
  homePage,
  links,
  person,
} from "@/lib/constants";

const seoTitle = "Education — Maruf Hasan Mithon";
const seoDescription =
  "Education and academic background of Maruf Hasan Mithon — B.Sc. in Computer Science & Engineering at German University Bangladesh.";

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  robots: { index: true, follow: true },
  alternates: { canonical: links.education },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    type: "website",
    url: `${person.siteUrl}${links.education}`,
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

export default function EducationPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden pb-32 md:pb-20 md:pl-[168px]">
      <DockNav />
      <MobileMenu />
      <ResumeButton withTalk />

      <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col px-5 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        <h1 className="font-display max-w-[820px] text-[30px] leading-[1.12] font-medium tracking-tight text-ink sm:text-[44px] md:text-[56px]">
          {homePage.educationTitle}{" "}
          <span className="text-accent">and how I got here.</span>
        </h1>

        <p className="mt-5 max-w-[640px] text-sm leading-relaxed text-muted sm:text-base">
          Where the fundamentals come from — degree, coursework and the campus work that
          keeps the problem-solving sharp.
        </p>

        <div className="mt-9 flex flex-col gap-4">
          {education.map((item) => (
            <article
              key={item.institution}
              className="rounded-3xl border border-line bg-white p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/30 sm:p-7"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10">
                    <GraduationCap
                      className="size-5 text-accent"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-ink sm:text-lg">
                      {item.degree}
                    </h2>
                    <p className="text-sm text-muted">{item.institution}</p>
                  </div>
                </div>

                <span className="self-start rounded-full border border-line bg-[#f3eff8] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-ink/70 uppercase">
                  {item.period}
                </span>
              </div>

              <p className="mt-5 font-mono text-[11px] text-ink/70">{item.detail}</p>
            </article>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="font-display text-xl font-medium tracking-tight text-ink sm:text-2xl">
            {homePage.achievementsTitle}
          </h2>

          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {achievements.map((item) => (
              <li
                key={`${item.role}-${item.org}`}
                className="rounded-2xl border border-line bg-[#f3eff8] p-5 transition-colors duration-300 hover:border-accent/25"
              >
                <Award className="size-5 text-accent" strokeWidth={1.75} aria-hidden="true" />
                <p className="mt-3 text-sm font-bold tracking-tight text-ink">{item.role}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{item.org}</p>
                {item.detail && (
                  <p className="mt-1 font-mono text-[10px] tracking-[0.1em] text-ink/50 uppercase">
                    {item.detail}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <ConsultBanner />
      </div>
    </main>
  );
}
