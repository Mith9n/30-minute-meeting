import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homePage, links, person } from "@/lib/constants";

export default function HomeStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[env(safe-area-inset-bottom)] md:bottom-6 md:px-6 md:pb-0">
      <div className="flex w-full items-center gap-2.5 border-t border-white/10 bg-surface/92 px-3 py-2.5 backdrop-blur-xl md:w-auto md:gap-5 md:rounded-full md:border md:py-2 md:pr-2.5 md:pl-3 md:shadow-[0_14px_44px_rgba(120,30,200,0.18)]">
        <Image
          src={links.avatar}
          alt={person.name}
          width={40}
          height={40}
          className="size-8 shrink-0 rounded-full border border-white/15 object-cover md:size-9"
        />

        <p className="flex min-w-0 flex-1 items-center gap-2 font-mono text-[9px] tracking-[0.08em] text-white/70 uppercase md:flex-none md:text-[11px]">
          <span
            className="pulse-dot size-1.5 shrink-0 rounded-full bg-[#4ade80]"
            aria-hidden="true"
          />
          <span className="truncate">{homePage.stickyCta.label}</span>
        </p>

        <Link
          href={links.booking}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#c770ff]/60 bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-3 py-2 font-mono text-[9px] font-bold tracking-[0.06em] text-[#1a0a2a] uppercase transition-transform duration-300 hover:-translate-y-0.5 md:px-4 md:text-[11px]"
        >
          {homePage.stickyCta.button}
          <ArrowUpRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
