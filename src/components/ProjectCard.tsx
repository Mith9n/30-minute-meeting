import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import type { Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_16px_44px_rgba(120,30,200,0.15)]">
      {/* Thumbnail */}
      <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-line bg-[#f2eff7]">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain"
          />
        ) : (
          <div className="flex size-full items-center justify-center px-6 text-center">
            <span className="font-mono text-[11px] tracking-[0.18em] text-ink/35 uppercase">
              {project.title.split(" — ")[0]}
            </span>
          </div>
        )}

        {project.status === "running" && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-[#f3eff8] px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-ink/85 uppercase backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#4ade80]" />
            Running
          </span>
        )}

        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-[#f3eff8] px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-ink/80 uppercase backdrop-blur-md">
          {project.repo === "private" ? (
            <Lock className="size-2.5" strokeWidth={2} aria-hidden="true" />
          ) : (
            <GitHubIcon className="size-2.5" />
          )}
          {project.repo === "private" ? "Private Repo" : "Public Repo"}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.12em] uppercase">
          <span className="text-ink/45">
            {indexLabel} · {project.year}
          </span>
          <span className="text-right text-accent">
            {project.categories.join(" · ")}
          </span>
        </div>

        <h3 className="font-display mt-3 text-lg leading-snug font-semibold tracking-tight text-ink sm:text-xl">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-accent-light"
          >
            {project.title.split(" — ")[0]}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 font-mono text-[10px] tracking-[0.12em] uppercase">
          <Link
            href={`/projects/${project.slug}`}
            className="text-ink/70 transition-colors hover:text-ink"
          >
            Details →
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent transition-colors hover:text-accent-light"
            >
              Live link
              <ArrowUpRight className="size-3" strokeWidth={2.25} aria-hidden="true" />
            </a>
          ) : (
            <span className="text-ink/35">Live link pending</span>
          )}
        </div>
      </div>
    </article>
  );
}
