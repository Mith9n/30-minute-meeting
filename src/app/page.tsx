import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Clock,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import BackgroundGlow from "@/components/BackgroundGlow";
import DockNav from "@/components/DockNav";
import MobileMenu from "@/components/MobileMenu";
import HomeStickyCta from "@/components/HomeStickyCta";
import ResumeButton from "@/components/ResumeButton";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons";
import {
  achievements,
  education,
  experience,
  homePage,
  links,
  person,
  skillGroups,
} from "@/lib/constants";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: homePage.seoTitle,
  description: homePage.seoDescription,
  robots: { index: true, follow: true },
  alternates: { canonical: links.home },
  openGraph: {
    title: homePage.seoTitle,
    description: homePage.seoDescription,
    type: "profile",
    url: person.siteUrl,
    siteName: person.name,
    images: [
      {
        url: links.ogImage,
        width: 1200,
        height: 627,
        alt: homePage.seoTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homePage.seoTitle,
    description: homePage.seoDescription,
    images: [links.ogImage],
  },
};

type SocialLink = {
  label: string;
  href: string;
  Icon: ComponentType<{ className?: string }>;
};

const socials: SocialLink[] = [
  { label: "GitHub", href: links.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: links.whatsapp, Icon: WhatsAppIcon },
  { label: "Telegram", href: links.telegram, Icon: Send },
  { label: "Email", href: `mailto:${person.email}`, Icon: Mail },
];

const featured = projects[0];
const stack = Array.from(new Set(experience.flatMap((job) => job.stack)));

function SectionHeading({
  kicker,
  title,
  highlight,
}: {
  kicker: string;
  title: string;
  highlight?: string;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase sm:text-[11px]">
        {kicker}
      </p>
      <h2 className="font-display max-w-[860px] text-2xl leading-[1.12] font-medium tracking-tight text-white sm:text-3xl md:text-[40px]">
        {title}{" "}
        {highlight && <span className="text-accent">{highlight}</span>}
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden pb-52 md:pb-32">
      <BackgroundGlow />
      <DockNav raised />
      <MobileMenu />
      <ResumeButton withTalk />

      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col px-5 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        {/* Hero */}
        <header className="flex flex-col">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-white/70 uppercase backdrop-blur-md">
            <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {homePage.badge}
          </p>

          <h1 className="font-display mt-6 text-[30px] leading-[1.1] font-medium tracking-tight text-white sm:text-[44px] md:text-[60px]">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{homePage.heroHey}</span>
              <span className="inline-flex size-[0.78em] shrink-0 items-center justify-center rounded-full bg-[linear-gradient(140deg,#c770ff,#8b16db_55%,#3b0764)] p-[2px]">
                <Image
                  src={links.avatar}
                  alt={person.name}
                  width={112}
                  height={112}
                  priority
                  className="size-full rounded-full object-cover"
                />
              </span>
              <span>{homePage.heroName}</span>
            </span>

            <span className="mt-1 block text-white">{homePage.heroRole}</span>

            <span className="mt-2 flex items-start gap-2.5">
              <span className="mt-[0.28em] inline-flex size-[0.6em] shrink-0 items-center justify-center rounded-[0.18em] border border-white/12 bg-white/[0.06]">
                <Layers className="size-[0.38em] text-accent" strokeWidth={2} aria-hidden="true" />
              </span>
              <span>{homePage.heroLineOne}</span>
            </span>

            <span className="mt-0.5 flex items-start gap-2.5">
              <span className="mt-[0.28em] inline-flex size-[0.6em] shrink-0 items-center justify-center rounded-[0.18em] border border-white/12 bg-white/[0.06]">
                <Sparkles
                  className="size-[0.38em] text-accent"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
              <span>{homePage.heroLineTwo}</span>
            </span>
          </h1>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-white"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>

          <p className="mt-7 max-w-[700px] text-sm leading-relaxed text-white/80 sm:text-base">
            {homePage.intro}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-muted sm:text-xs">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
              {person.location}
            </span>
            <a
              href={`mailto:${person.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="size-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
              {person.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
              {person.timezone}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={links.booking}
              className="inline-flex items-center gap-2 rounded-xl border border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-5 py-3 text-sm font-bold text-[#1a0a2a] shadow-[0_0_24px_rgba(166,36,245,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Wanna talk?
              <ArrowUpRight className="size-4" strokeWidth={2.25} aria-hidden="true" />
            </Link>
            <Link
              href={links.projects}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:shadow-[0_0_22px_rgba(166,36,245,0.16)]"
            >
              See projects
              <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* About */}
        <section id="about" className="mt-16 scroll-mt-24 border-t border-white/8 pt-10 md:mt-20">
          <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase sm:text-[11px]">
            {homePage.aboutKicker}
          </p>

          <div className="mt-6 flex max-w-[860px] flex-col gap-4">
            {homePage.about.map((item) => (
              <p key={item.lead} className="text-sm leading-relaxed text-muted sm:text-base">
                <strong className="font-display font-medium text-white">{item.lead}</strong>{" "}
                {item.body}
              </p>
            ))}
          </div>

          <p className="mt-6 max-w-[700px] border-l border-white/10 pl-4 font-mono text-[11px] leading-relaxed text-white/45">
            {homePage.aboutNote}
          </p>
        </section>

        {/* Experience */}
        <section id="experience" className="mt-16 scroll-mt-24 md:mt-20">
          <SectionHeading
            kicker={homePage.experienceKicker}
            title={homePage.experienceTitle}
            highlight={homePage.experienceHighlight}
          />

          <div className="mt-5 flex flex-wrap gap-1.5">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-white/75 uppercase"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4">
            {experience.map((job) => (
              <article
                key={`${job.company}-${job.role}`}
                className="rounded-3xl border border-white/8 bg-surface/80 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/30 sm:p-7"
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
                      <h3 className="text-base font-bold tracking-tight text-white sm:text-lg">
                        {job.role}
                      </h3>
                      <p className="text-sm text-muted">{job.company}</p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-white/70 uppercase">
                    {job.current && <span className="size-1.5 rounded-full bg-[#4ade80]" />}
                    {job.period}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-white/80">{job.summary}</p>

                <ul className="mt-4 flex flex-col gap-2.5">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <span
                        className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Featured project */}
          {featured && (
            <article className="mt-4 overflow-hidden rounded-3xl border border-white/8 bg-surface/80 backdrop-blur-sm transition-colors duration-300 hover:border-accent/30">
              <div className="relative aspect-[16/7] w-full border-b border-white/8 bg-page">
                {featured.thumbnail ? (
                  <Image
                    src={featured.thumbnail}
                    alt={`${featured.title} preview`}
                    fill
                    sizes="(max-width: 1120px) 100vw, 1050px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-white/35 uppercase">
                      {featured.title.split(" — ")[0]}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col p-5 sm:p-7">
                <p className="font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">
                  {featured.year} · {featured.categories.join(" · ")}
                </p>
                <h3 className="font-display mt-3 text-xl leading-snug font-medium tracking-tight text-white sm:text-2xl">
                  {featured.title.split(" — ")[0]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{featured.description}</p>

                <ul className="mt-4 flex flex-col gap-2">
                  {featured.highlights?.slice(0, 2).map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-xs leading-relaxed text-muted sm:text-sm"
                    >
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-accent"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/projects/${featured.slug}`}
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl border border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-5 py-3 text-sm font-bold text-[#1a0a2a] shadow-[0_0_24px_rgba(166,36,245,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  View case study
                  <ArrowUpRight className="size-4" strokeWidth={2.25} aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}
        </section>

        {/* Education */}
        <section id="education" className="mt-16 scroll-mt-24 md:mt-20">
          <SectionHeading kicker={homePage.educationKicker} title={homePage.educationTitle} />

          <div className="mt-6 flex flex-col gap-4">
            {education.map((item) => (
              <article
                key={item.institution}
                className="rounded-3xl border border-white/8 bg-surface/80 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/30 sm:p-7"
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
                      <h3 className="text-base font-bold tracking-tight text-white sm:text-lg">
                        {item.degree}
                      </h3>
                      <p className="text-sm text-muted">{item.institution}</p>
                    </div>
                  </div>

                  <span className="self-start rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-white/70 uppercase">
                    {item.period}
                  </span>
                </div>

                <p className="mt-5 font-mono text-[11px] text-white/70">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-16 scroll-mt-24 md:mt-20">
          <SectionHeading kicker={homePage.skillsKicker} title={homePage.skillsTitle} />

          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-accent/25"
              >
                <dt className="font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
                  {group.label}
                </dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-white/80"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Leadership & achievements */}
        <section id="leadership" className="mt-16 scroll-mt-24 md:mt-20">
          <SectionHeading
            kicker={homePage.achievementsKicker}
            title={homePage.achievementsTitle}
          />

          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {achievements.map((item) => (
              <li
                key={`${item.role}-${item.org}`}
                className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-accent/25"
              >
                <Award className="size-5 text-accent" strokeWidth={1.75} aria-hidden="true" />
                <p className="mt-3 text-sm font-bold tracking-tight text-white">{item.role}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{item.org}</p>
                {item.detail && (
                  <p className="mt-1 font-mono text-[10px] tracking-[0.1em] text-white/50 uppercase">
                    {item.detail}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Process */}
        <section id="process" className="mt-16 scroll-mt-24 md:mt-20">
          <SectionHeading
            kicker={homePage.processKicker}
            title={homePage.processTitle}
            highlight={homePage.processHighlight}
          />

          <ol className="relative mt-8 flex flex-col gap-5 md:gap-3">
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[15px] w-px border-l border-dashed border-white/15 md:left-1/2"
            />
            {homePage.processSteps.map((step, index) => (
              <li
                key={step.number}
                className="relative pl-11 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-4 left-[11px] size-[9px] rounded-full bg-accent md:left-1/2 md:-translate-x-1/2"
                />
                <div
                  className={`rounded-2xl border border-white/8 bg-surface/80 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/25 sm:p-6 ${
                    index % 2 === 0 ? "md:col-start-1 md:mr-4" : "md:col-start-2 md:ml-4"
                  }`}
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent">
                    {step.number}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-medium tracking-tight text-white sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.1em] text-white/40 uppercase">
                    {step.meta}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA */}
        <section className="mt-16 rounded-[32px] border border-white/10 bg-surface/80 p-7 text-center shadow-[0_10px_40px_rgba(120,30,200,0.14)] backdrop-blur-sm sm:p-10 md:mt-20">
          <h2 className="font-display text-xl font-medium tracking-tight text-white sm:text-2xl">
            {homePage.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-sm leading-relaxed text-muted">
            {homePage.ctaBody}
          </p>
          <Link
            href={links.booking}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-5 py-3 text-sm font-bold text-[#1a0a2a] shadow-[0_0_24px_rgba(166,36,245,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            {homePage.ctaButton}
            <ArrowUpRight className="size-4" strokeWidth={2.25} aria-hidden="true" />
          </Link>
        </section>
      </div>

      <HomeStickyCta />
    </main>
  );
}
