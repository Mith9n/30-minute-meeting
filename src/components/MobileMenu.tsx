"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  Folder,
  GraduationCap,
  Home,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { links, navItems, navMenu } from "@/lib/constants";

const ICONS = {
  home: Home,
  projects: Folder,
  experience: Briefcase,
  education: GraduationCap,
  admin: ShieldCheck,
} as const;

function isActive(href: string, pathname: string) {
  if (href.startsWith("/#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={navMenu.open}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="fixed top-5 left-5 z-40 inline-flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/80 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white md:hidden"
      >
        <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </button>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={navMenu.title}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#050407]/95 backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center justify-between px-5 pt-5">
            <span className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
              {navMenu.title}
            </span>

            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              aria-label={navMenu.close}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white/80 transition-colors hover:border-white/25 hover:text-white"
            >
              <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1 px-3">
            {navItems.map((item, index) => {
              const Icon = ICONS[item.icon];
              const active = isActive(item.href, pathname);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-colors ${
                    active
                      ? "border-accent/35 bg-accent/10 text-white"
                      : "border-transparent text-white/80 hover:border-white/10 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                    <Icon
                      className={`size-[18px] ${active ? "text-accent-light" : "text-white/75"}`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="flex-1 text-[15px] font-medium tracking-tight">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] text-white/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-2.5 px-5 pt-8 pb-7">
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-bold tracking-tight text-white"
            >
              <FileText className="size-4 text-white/80" strokeWidth={1.75} aria-hidden="true" />
              {navMenu.resume}
            </a>

            <Link
              href={links.booking}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-4 py-3 text-sm font-bold tracking-tight text-[#1a0a2a]"
            >
              {navMenu.book}
              <ArrowUpRight className="size-4" strokeWidth={2.5} aria-hidden="true" />
            </Link>

            <p className="mt-1 text-center font-mono text-[10px] tracking-[0.16em] text-white/35 uppercase">
              {navMenu.note}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
