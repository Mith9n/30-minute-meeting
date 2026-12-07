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

const SKINS = {
  dark: {
    shell:
      "border-line bg-[#f3eff8] shadow-[0_10px_40px_rgba(120,30,200,0.14)]",
    item: "hover:bg-[#f3eff8] hover:shadow-[0_0_20px_rgba(166,36,245,0.20)]",
    active: "text-accent-light",
    idle: "text-ink/80 group-hover:text-ink",
    tip: "border-line bg-white text-ink/80",
  },
  light: {
    shell:
      "border-ink/10 bg-white/85 shadow-[0_10px_34px_rgba(12,21,18,0.12)]",
    item: "hover:bg-ink/[0.06] hover:shadow-none",
    active: "text-accent-deep",
    idle: "text-ink/65 group-hover:text-ink",
    tip: "border-ink/10 bg-white text-ink/75",
  },
} as const;

export default function DockNav({
  raised = false,
  light = true,
}: {
  raised?: boolean;
  light?: boolean;
}) {
  const pathname = usePathname();
  const skin = light ? SKINS.light : SKINS.dark;

  return (
    <nav
      aria-label="Primary"
      className={`fixed left-1/2 z-40 hidden -translate-x-1/2 flex-row items-center gap-1 rounded-full border p-2 backdrop-blur-md md:top-1/2 md:bottom-auto md:left-[30px] md:flex md:w-[64px] md:-translate-x-0 md:-translate-y-1/2 md:flex-col md:gap-2.5 md:px-2 md:py-3 ${skin.shell} ${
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
            className={`group relative flex size-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-105 md:size-10 ${skin.item}`}
          >
            <Icon
              className={`size-[26px] transition-colors duration-300 md:size-5 ${
                active ? skin.active : skin.idle
              }`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span
              className={`pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-md border px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block ${skin.tip}`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
