import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import BackgroundGlow from "@/components/BackgroundGlow";
import { GitHubIcon } from "@/components/icons";
import DockNav from "@/components/DockNav";
import MobileMenu from "@/components/MobileMenu";
import ResumeButton from "@/components/ResumeButton";
import { links, person } from "@/lib/constants";
import { getProject, projects } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  const title = `${project.title} — Maruf Hasan Mithon`;
  const url = `${person.siteUrl}/projects/${project.slug}`;

  return {
    title,
    description: project.description,
    robots: { index: true, follow: true },
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      type: "article",
      url,
      siteName: person.name,
      images: [project.thumbnail ?? links.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
      images: [project.thumbnail ?? links.ogImage],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <main className="relative min-h-screen overflow-x-hidden pb-32 md:pb-20">
      <BackgroundGlow />
      <DockNav />
      <MobileMenu />
      <ResumeButton withTalk />

      <div className="relative z-10 mx-auto flex w-full max-w-[900px] flex-col px-5 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        <Link
          href={links.projects}
          className="inline-flex w-fit items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-white sm:text-[11px]"
        >
          <ArrowLeft className="size-3.5" strokeWidth={2} aria-hidden="true" />
          All projects
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] tracking-[0.14em] uppercase">
          <span className="text-accent">{project.categories.join(" · ")}</span>
          <span className="text-white/30">/</span>
          <span className="text-white/50">{project.year}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-white/70">
            {project.repo === "private" ? (
              <Lock className="size-2.5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <GitHubIcon className="size-2.5" />
            )}
            {project.repo === "private" ? "Private repo" : "Public repo"}
          </span>
          {project.status === "running" && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-white/70">
              <span className="size-1.5 rounded-full bg-[#4ade80]" />
              Running
            </span>
          )}
        </div>

        <h1 className="font-display mt-4 text-3xl leading-[1.12] font-medium tracking-tight text-white sm:text-4xl md:text-[52px]">
          {project.title}
        </h1>

        <p className="mt-5 max-w-[680px] text-sm leading-relaxed text-muted sm:text-base">
          {project.description}
        </p>

        {/* Preview */}
        <div className="relative mt-9 aspect-[16/7] w-full overflow-hidden rounded-3xl border border-white/8 bg-[linear-gradient(150deg,#170a26_0%,#0b0711_55%,#1d0b31_100%)]">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={`${project.title} preview`}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 900px"
              className="object-contain"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <span className="font-mono text-[11px] tracking-[0.18em] text-white/35 uppercase">
                {project.title.split(" — ")[0]}
              </span>
            </div>
          )}
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <section className="mt-10">
            <h2 className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
              What it does
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.techStack && project.techStack.length > 0 && (
          <section className="mt-9">
            <h2 className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
              Tech stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-white/80 uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-5 py-3 text-sm font-bold text-[#1a0a2a] shadow-[0_0_24px_rgba(166,36,245,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Live link
              <ArrowUpRight className="size-4" strokeWidth={2.25} aria-hidden="true" />
            </a>
          ) : (
            <span className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 font-mono text-[11px] tracking-[0.12em] text-white/45 uppercase">
              Live link pending
            </span>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:shadow-[0_0_22px_rgba(166,36,245,0.16)]"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          )}

          <Link
            href={links.booking}
            className="inline-flex items-center gap-2 rounded-xl border border-white/12 px-5 py-3 text-sm font-bold text-white/80 transition-colors hover:border-white/30 hover:text-white"
          >
            Sit with me
            <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
