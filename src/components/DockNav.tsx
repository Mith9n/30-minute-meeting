"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Folder,
  GraduationCap,
  Home,
  ShieldCheck,
} from "lucide-react";
import { navItems } from "@/lib/constants";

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

export default function DockNav({ raised = false }: { raised?: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className={`fixed left-1/2 z-40 flex -translate-x-1/2 flex-row items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-2 shadow-[0_10px_40px_rgba(120,30,200,0.14)] backdrop-blur-md md:top-1/2 md:bottom-auto md:left-[30px] md:w-[95px] md:-translate-x-0 md:-translate-y-1/2 md:flex-col md:gap-3 md:p-3 ${
        raised ? "bottom-[86px]" : "bottom-5"
      }`}
    >
      {navItems.map((item) => {
        const Icon = ICONS[item.icon];
        const active = isActive(item.href, pathname);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            className="group relative flex size-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-105 hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(166,36,245,0.20)] md:size-14"
          >
            <Icon
              className={`size-[26px] transition-colors duration-300 md:size-7 ${
                active
                  ? "text-accent-light"
                  : "text-white/80 group-hover:text-white"
              }`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-md border border-white/10 bg-surface px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-white/80 uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
