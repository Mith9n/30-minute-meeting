import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Layers,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import DockNav from "@/components/DockNav";
import MobileMenu from "@/components/MobileMenu";
import HomeStickyCta from "@/components/HomeStickyCta";
import ResumeButton from "@/components/ResumeButton";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons";
import { techIcons } from "@/components/tech-icons";
import { homePage, links, person, skillGroups } from "@/lib/constants";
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
        width: 1600,
        height: 900,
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

const featured = projects[0];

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

function SectionHeading({
  title,
  highlight,
}: {
  title: string;
  highlight?: string;
}) {
  return (
    <h2 className="font-display max-w-[820px] text-[26px] leading-[1.14] font-medium tracking-tight text-ink sm:text-[34px] md:text-[40px]">
      {title} {highlight && <span className="text-accent">{highlight}</span>}
    </h2>
  );
}

const primaryButton =
  "inline-flex items-center gap-2 plum-gradient rounded-xl px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110";

const secondaryButton =
  "inline-flex items-center gap-2 rounded-xl border border-ink/15 bg-[#f3eff8] px-5 py-3 text-sm font-bold text-ink backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#f3eff8]";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden pb-32 text-ink md:pb-32 md:pl-[168px]">
      <DockNav raised light />
      <MobileMenu />
      <ResumeButton withTalk light />

      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col px-5 pt-24 sm:px-6 sm:pt-28 md:pt-24">
        {/* Hero */}
        <header className="flex flex-col">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] text-accent-deep uppercase">
            <span
              className="size-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            {homePage.badge}
          </p>

                    <h1 className="mt-6 font-display text-[32px] leading-[1.12] font-medium tracking-tight text-ink sm:text-5xl md:text-[62px]">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{homePage.heroHey}</span>
              <span className="inline-flex size-[0.8em] shrink-0 items-center justify-center rounded-full bg-white p-[2px] ring-2 ring-accent/20">
                <Image
                  src={links.avatar}
                  alt={person.name}
                  width={112}
                  height={112}
                  priority
                  className="size-full rounded-full object-cover"
                />
              </span>
              <span className="plum-text inline-block">{homePage.heroName}</span>
            </span>

            <span className="mt-1 block text-ink">{homePage.heroRole}</span>

            <span className="mt-2 flex items-start gap-2.5">
              <span className="mt-[0.3em] inline-flex size-[0.58em] shrink-0 items-center justify-center rounded-[0.18em] bg-accent-soft ring-1 ring-accent/20">
                <Layers
                  className="size-[0.36em] text-accent-deep"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
              <span>{homePage.heroLineOne}</span>
            </span>

            <span className="mt-0.5 flex items-start gap-2.5">
              <span className="mt-[0.3em] inline-flex size-[0.58em] shrink-0 items-center justify-center rounded-[0.18em] bg-accent-soft ring-1 ring-accent/20">
                <Sparkles
                  className="size-[0.36em] text-accent-deep"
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
                className="inline-flex size-9 items-center justify-center rounded-full border border-ink/15 bg-[#f3eff8] text-ink/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-[#f3eff8] hover:text-ink"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>

          <p className="mt-7 max-w-[700px] text-sm leading-relaxed text-muted sm:text-base">
            {homePage.intro}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            {homePage.heroTech.map((tech) => {
              const Icon = techIcons[tech];
              return (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-md border border-ink/15 bg-[#f3eff8] px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-ink/70 uppercase"
                >
                  {Icon && (
                    <Icon className="size-3 shrink-0 text-accent-deep" />
                  )}
                  {tech}
                </span>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-ink/55 sm:text-xs">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
              {person.location}
            </span>
            <a
              href={`mailto:${person.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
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
            <Link href={links.booking} className={primaryButton}>
              Wanna talk?
              <ArrowUpRight className="size-4" strokeWidth={2.25} aria-hidden="true" />
            </Link>
            <Link href={links.projects} className={secondaryButton}>
              See projects
              <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* About */}
        <section id="about" className="mt-16 scroll-mt-24 border-t border-line pt-10 md:mt-20">
          <SectionHeading
            title={homePage.aboutTitle}
            highlight={homePage.aboutHighlight}
          />

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {homePage.aboutTimeline.map((item, index) => {
              const isLatest = index === homePage.aboutTimeline.length - 1;
              return (
                <li
                  key={item.label}
                  className={
                    isLatest
                      ? "flex flex-col rounded-2xl border border-accent/25 bg-accent-soft p-5 sm:col-span-2 sm:p-6"
                      : "group flex flex-col rounded-2xl border border-line bg-white p-5 transition-colors duration-300 hover:border-accent/35"
                  }
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="size-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] tracking-[0.14em] text-accent-deep uppercase">
                      {item.period}
                    </span>
                  </div>
                  <p className="font-display mt-2.5 text-lg leading-snug font-medium tracking-tight text-ink">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {item.body}
                  </p>
                </li>
              );
            })}
          </ul>

          <blockquote className="mt-3 rounded-2xl border border-line bg-white p-5 sm:p-6">
            <p className="font-display text-base leading-snug font-medium tracking-tight text-ink italic sm:text-lg">
              “{homePage.aboutQuote}”
            </p>
          </blockquote>
        </section>

        {/* Featured project */}
        {featured && (
          <section id="featured" className="mt-16 scroll-mt-24 md:mt-24">
            <SectionHeading
              title={homePage.experienceTitle}
              highlight={homePage.experienceHighlight}
            />
            <p className="mt-4 max-w-[680px] text-sm leading-relaxed text-ink/70 sm:text-base">
              {homePage.intro}
            </p>

            {featured.techStack && (
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {featured.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-white px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-ink/70 uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <article className="mt-7 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(12,21,18,0.05)]">
              <div className="relative aspect-[1377/832] w-full border-b border-line bg-[#f2eff7]">
                {featured.thumbnail ? (
                  <Image
                    src={featured.thumbnail}
                    alt={`${featured.title} preview`}
                    fill
                    sizes="(max-width: 1160px) 100vw, 1049px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-ink/35 uppercase">
                      {featured.title.split(" — ")[0]}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col p-6 sm:p-7">
                <p className="font-mono text-[10px] tracking-[0.14em] text-ink/50 uppercase">
                  {featured.year} · {featured.categories.join(" · ")}
                </p>
                <h3 className="font-display mt-2 text-xl leading-snug font-medium tracking-tight text-ink sm:text-2xl">
                  {featured.title.split(" — ")[0]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  {featured.description}
                </p>

                <ul className="mt-4 flex flex-col gap-2">
                  {featured.highlights?.slice(0, 2).map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-2 text-xs leading-relaxed text-ink/65 sm:text-sm"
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

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                  <Link
                    href={`/projects/${featured.slug}`}
                    className={primaryButton}
                  >
                    Case study
                    <ArrowUpRight
                      className="size-4"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                  </Link>
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/70 transition-colors hover:text-accent-deep"
                    >
                      Live site
                      <ArrowUpRight
                        className="size-3.5"
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </section>
        )}

        {/* Skills */}
        <section id="skills" className="mt-16 scroll-mt-24 md:mt-20">
          <SectionHeading
            title={homePage.skillsTitle}
            highlight={homePage.skillsHighlight}
          />

          <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl border border-line bg-white p-5 transition-colors duration-300 hover:border-accent/35"
              >
                <dt className="font-mono text-[10px] tracking-[0.18em] text-accent-deep uppercase">
                  {group.label}
                </dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-line bg-[#f6f3fa] px-2 py-1 text-[11px] text-ink/70"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Process */}
        <section id="process" className="relative mt-16 scroll-mt-24 md:mt-20">
          <SectionHeading
            title={homePage.processTitle}
            highlight={homePage.processHighlight}
          />

          <ol className="relative mt-8 flex flex-col gap-5 md:gap-3">
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[15px] w-px border-l border-dashed border-line md:left-1/2"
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
                  className={`rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(12,21,18,0.04)] transition-colors duration-300 hover:border-accent/35 sm:p-6 ${
                    index % 2 === 0 ? "md:col-start-1 md:mr-4" : "md:col-start-2 md:ml-4"
                  }`}
                >
                  <p className="inline-flex items-center rounded-md bg-accent-soft px-2 py-1 font-mono text-[10px] tracking-[0.14em] text-accent-deep">
                    {step.number}
                  </p>
                  <h3 className="font-display mt-3 text-lg font-medium tracking-tight text-ink sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {step.body}
                  </p>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.1em] text-ink/50 uppercase">
                    {step.meta}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* CTA */}
        <section className="mt-16 flex flex-col items-start gap-5 rounded-2xl plum-gradient p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7 md:mt-20">
          <div className="flex items-center gap-3">
            <Image
              src={links.avatar}
              alt={person.name}
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-full border border-white/40 object-cover"
            />
            <div>
              <h2 className="font-display text-base font-medium tracking-tight sm:text-lg">
                {homePage.ctaTitle}
              </h2>
              <p className="mt-1 max-w-[560px] text-xs leading-relaxed text-white/85 sm:text-sm">
                {homePage.ctaBody}
              </p>
            </div>
          </div>
          <Link
            href={links.booking}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-accent-deep transition-transform duration-300 hover:-translate-y-0.5"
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
