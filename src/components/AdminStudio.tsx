"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import {
  getDraftSnapshot,
  resetDraftSnapshot,
  setDraftSnapshot,
  subscribeToDraft,
} from "@/lib/adminDraft";
import { adminPage } from "@/lib/constants";
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent/50";
const labelClass =
  "font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase";
const iconButtonClass =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/60 transition-colors hover:border-white/25 hover:text-white";

function fromLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function fromList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function serializeProjects(list: Project[]) {
  const fallbackYear = new Date().getFullYear();

  const body = list
    .map((project) => {
      const lines = [
        `    slug: ${JSON.stringify(project.slug)},`,
        `    title: ${JSON.stringify(project.title)},`,
        `    description: ${JSON.stringify(project.description)},`,
        `    year: ${Number.isFinite(project.year) ? project.year : fallbackYear},`,
        `    categories: [${project.categories
          .map((category) => JSON.stringify(category))
          .join(", ")}],`,
      ];

      if (project.thumbnail) {
        lines.push(`    thumbnail: ${JSON.stringify(project.thumbnail)},`);
      }

      lines.push(`    repo: ${JSON.stringify(project.repo)},`);

      if (project.status) {
        lines.push(`    status: ${JSON.stringify(project.status)},`);
      }
      if (project.liveUrl) {
        lines.push(`    liveUrl: ${JSON.stringify(project.liveUrl)},`);
      }
      if (project.githubUrl) {
        lines.push(`    githubUrl: ${JSON.stringify(project.githubUrl)},`);
      }
      if (project.techStack?.length) {
        lines.push(
          `    techStack: [${project.techStack
            .map((tech) => JSON.stringify(tech))
            .join(", ")}],`,
        );
      }
      if (project.highlights?.length) {
        lines.push(
          `    highlights: [${project.highlights
            .map((highlight) => JSON.stringify(highlight))
            .join(", ")}],`,
        );
      }

      return `  {\n${lines.join("\n")}\n  },`;
    })
    .join("\n");

  return `export const projects: Project[] = [\n${body}\n];\n`;
}

function copyWithFallback(text: string) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);

  return Promise.resolve();
}

export default function AdminStudio({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const draft = useSyncExternalStore(
    subscribeToDraft,
    () => getDraftSnapshot(initialProjects),
    () => initialProjects,
  );
  const [openIndex, setOpenIndex] = useState<number | null>(
    initialProjects.length > 0 ? 0 : null,
  );
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const code = useMemo(() => serializeProjects(draft), [draft]);

  const stats = useMemo(() => {
    const running = draft.filter((project) => project.status === "running").length;
    const privateRepos = draft.filter(
      (project) => project.repo === "private",
    ).length;
    const categories = new Set(draft.flatMap((project) => project.categories))
      .size;

    return [
      { label: adminPage.stats.projects, value: draft.length },
      { label: adminPage.stats.running, value: running },
      { label: adminPage.stats.privateRepos, value: privateRepos },
      { label: adminPage.stats.categories, value: categories },
    ];
  }, [draft]);

  function update(index: number, patch: Partial<Project>) {
    setDraftSnapshot(
      draft.map((project, position) =>
        position === index ? { ...project, ...patch } : project,
      ),
    );
  }

  function toggleCategory(index: number, category: ProjectCategory) {
    setDraftSnapshot(
      draft.map((project, position) => {
        if (position !== index) return project;

        const categories = project.categories.includes(category)
          ? project.categories.filter((item) => item !== category)
          : [...project.categories, category];

        return { ...project, categories };
      }),
    );
  }

  function addProject() {
    const used = new Set(draft.map((project) => project.slug));
    let counter = draft.length + 1;
    let slug = `new-project-${counter}`;
    while (used.has(slug)) {
      counter += 1;
      slug = `new-project-${counter}`;
    }

    setDraftSnapshot([
      {
        slug,
        title: "New project",
        description: "",
        year: new Date().getFullYear(),
        categories: ["Full Stack"],
        repo: "private",
      },
      ...draft,
    ]);
    setOpenIndex(0);
  }

  function removeProject(index: number) {
    setDraftSnapshot(draft.filter((_, position) => position !== index));
    setOpenIndex(null);
  }

  function resetDraft() {
    resetDraftSnapshot();
    setOpenIndex(initialProjects.length > 0 ? 0 : null);
  }

  async function copyCode() {
    try {
      await copyWithFallback(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setShowCode(true);
    }
  }

  return (
    <div className="mt-10 flex flex-col gap-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/8 bg-surface/80 p-4 backdrop-blur-sm"
          >
            <p className="font-display text-2xl font-medium text-white sm:text-3xl">
              {String(stat.value).padStart(2, "0")}
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={addProject}
          className="inline-flex items-center gap-2 rounded-xl border border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-4 py-2.5 text-sm font-bold text-[#1a0a2a] transition-transform duration-300 hover:-translate-y-0.5"
        >
          <Plus className="size-4" strokeWidth={2.5} aria-hidden="true" />
          {adminPage.actions.add}
        </button>

        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:border-white/25"
        >
          {copied ? (
            <Check className="size-4 text-[#4ade80]" strokeWidth={2.5} aria-hidden="true" />
          ) : (
            <Copy className="size-4" strokeWidth={2} aria-hidden="true" />
          )}
          {copied ? adminPage.actions.copied : adminPage.actions.copy}
        </button>

        <button
          type="button"
          onClick={resetDraft}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-white/80 transition-colors hover:border-white/25 hover:text-white"
        >
          <RotateCcw className="size-4" strokeWidth={2} aria-hidden="true" />
          {adminPage.actions.reset}
        </button>
      </div>

      <p className="max-w-[720px] border-l border-white/10 pl-4 font-mono text-[11px] leading-relaxed text-white/45">
        {adminPage.notice}
      </p>

      <section aria-labelledby="catalogue-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="catalogue-heading"
              className="font-display text-xl font-medium tracking-tight text-white sm:text-2xl"
            >
              {adminPage.editorTitle}
            </h2>
            <p className="mt-1 text-xs text-muted">{adminPage.editorNote}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowCode((value) => !value)}
            aria-expanded={showCode}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-white/60 uppercase transition-colors hover:text-white"
          >
            {adminPage.actions.showCode}
            <ChevronDown
              className={`size-3.5 transition-transform duration-200 ${showCode ? "rotate-180" : ""}`}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>

        {showCode && (
          <pre className="mt-4 max-h-80 overflow-auto rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-[11px] leading-relaxed text-white/75">
            <code>{code}</code>
          </pre>
        )}

        {draft.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-white/8 bg-surface/80 p-8 text-center text-sm text-muted">
            {adminPage.emptyState}
          </p>
        ) : (
          <ul className="mt-5 flex flex-col gap-3">
            {draft.map((project, index) => {
              const expanded = openIndex === index;

              return (
                <li
                  key={`${project.slug}-${index}`}
                  className="overflow-hidden rounded-2xl border border-white/8 bg-surface/80 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2 p-3 sm:gap-3 sm:p-4">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(expanded ? null : index)}
                      aria-expanded={expanded}
                      className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-1 py-1 text-left"
                    >
                      <span className="font-mono text-[10px] tracking-[0.14em] text-white/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-white">
                          {project.title || adminPage.labels.title}
                        </span>
                        <span className="mt-0.5 block truncate font-mono text-[10px] tracking-[0.1em] text-white/45 uppercase">
                          /{project.slug || "—"} · {project.year} ·{" "}
                          {project.categories.join(" · ") || "—"}
                        </span>
                      </span>
                      <ChevronDown
                        className={`size-4 shrink-0 text-white/50 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>

                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open the ${project.title} page`}
                      className={iconButtonClass}
                    >
                      <ArrowUpRight className="size-4" strokeWidth={2} aria-hidden="true" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => removeProject(index)}
                      aria-label={`Delete ${project.title}`}
                      className={`${iconButtonClass} hover:border-red-400/40 hover:text-red-300`}
                    >
                      <Trash2 className="size-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>

                  {expanded && (
                    <div className="grid gap-4 border-t border-white/8 p-4 sm:grid-cols-2 sm:p-5">
                      <label className="flex flex-col gap-1.5">
                        <span className={labelClass}>{adminPage.labels.slug}</span>
                        <input
                          type="text"
                          value={project.slug}
                          onChange={(event) =>
                            update(index, {
                              slug: event.target.value
                                .toLowerCase()
                                .replace(/\s+/g, "-"),
                            })
                          }
                          className={fieldClass}
                          placeholder="yesly"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className={labelClass}>{adminPage.labels.year}</span>
                        <input
                          type="number"
                          value={Number.isFinite(project.year) ? project.year : ""}
                          onChange={(event) =>
                            update(index, { year: Number(event.target.value) })
                          }
                          min={2000}
                          max={2100}
                          className={fieldClass}
                        />
                      </label>

                      <label className="flex flex-col gap-1.5 sm:col-span-2">
                        <span className={labelClass}>{adminPage.labels.title}</span>
                        <input
                          type="text"
                          value={project.title}
                          onChange={(event) =>
                            update(index, { title: event.target.value })
                          }
                          className={fieldClass}
                          placeholder="Project — What it is"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5 sm:col-span-2">
                        <span className={labelClass}>
                          {adminPage.labels.description}
                        </span>
                        <textarea
                          value={project.description}
                          onChange={(event) =>
                            update(index, { description: event.target.value })
                          }
                          rows={3}
                          className={fieldClass}
                          placeholder="One or two sentences on the problem and the product."
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className={labelClass}>{adminPage.labels.repo}</span>
                        <select
                          value={project.repo}
                          onChange={(event) =>
                            update(index, {
                              repo: event.target.value as Project["repo"],
                            })
                          }
                          className={fieldClass}
                        >
                          {adminPage.repoOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className={labelClass}>{adminPage.labels.status}</span>
                        <select
                          value={project.status ?? ""}
                          onChange={(event) =>
                            update(index, {
                              status:
                                event.target.value === ""
                                  ? undefined
                                  : (event.target.value as Project["status"]),
                            })
                          }
                          className={fieldClass}
                        >
                          {adminPage.statusOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className={labelClass}>{adminPage.labels.thumbnail}</span>
                        <input
                          type="text"
                          value={project.thumbnail ?? ""}
                          onChange={(event) =>
                            update(index, {
                              thumbnail: event.target.value.trim() || undefined,
                            })
                          }
                          className={fieldClass}
                          placeholder={adminPage.hints.thumbnail}
                        />
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className={labelClass}>{adminPage.labels.liveUrl}</span>
                        <input
                          type="url"
                          value={project.liveUrl ?? ""}
                          onChange={(event) =>
                            update(index, {
                              liveUrl: event.target.value.trim() || undefined,
                            })
                          }
                          className={fieldClass}
                          placeholder="https://"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5 sm:col-span-2">
                        <span className={labelClass}>{adminPage.labels.githubUrl}</span>
                        <input
                          type="url"
                          value={project.githubUrl ?? ""}
                          onChange={(event) =>
                            update(index, {
                              githubUrl: event.target.value.trim() || undefined,
                            })
                          }
                          className={fieldClass}
                          placeholder="https://github.com/"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5 sm:col-span-2">
                        <span className={labelClass}>
                          {adminPage.labels.techStack}{" "}
                          <span className="text-white/30 normal-case">
                            ({adminPage.hints.techStack})
                          </span>
                        </span>
                        <input
                          type="text"
                          value={(project.techStack ?? []).join(", ")}
                          onChange={(event) =>
                            update(index, {
                              techStack: fromList(event.target.value),
                            })
                          }
                          className={fieldClass}
                          placeholder="Next.js, TypeScript, MongoDB"
                        />
                      </label>

                      <label className="flex flex-col gap-1.5 sm:col-span-2">
                        <span className={labelClass}>
                          {adminPage.labels.highlights}{" "}
                          <span className="text-white/30 normal-case">
                            ({adminPage.hints.highlights})
                          </span>
                        </span>
                        <textarea
                          value={(project.highlights ?? []).join("\n")}
                          onChange={(event) =>
                            update(index, {
                              highlights: fromLines(event.target.value),
                            })
                          }
                          rows={3}
                          className={fieldClass}
                          placeholder={"Built the marketplace end to end.\nAdded booking requests with status tracking."}
                        />
                      </label>

                      <div className="flex flex-col gap-2 sm:col-span-2">
                        <span className={labelClass}>
                          {adminPage.labels.categories}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {projectCategories.map((category) => {
                            const active = project.categories.includes(category);

                            return (
                              <button
                                key={category}
                                type="button"
                                onClick={() => toggleCategory(index, category)}
                                aria-pressed={active}
                                className={`rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                                  active
                                    ? "border-accent/60 bg-accent/15 text-white"
                                    : "border-white/10 bg-white/[0.04] text-white/55 hover:border-white/25 hover:text-white"
                                }`}
                              >
                                {category}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
