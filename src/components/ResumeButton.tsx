import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { links } from "@/lib/constants";

export default function ResumeButton({ withTalk = false }: { withTalk?: boolean }) {
  return (
    <div className="fixed top-5 right-5 z-40 flex items-center gap-2 md:top-6 md:right-6 md:gap-3">
      <a
        href={links.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 text-sm font-bold tracking-tight text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.1] hover:shadow-[0_0_22px_rgba(166,36,245,0.16)] md:px-6 md:py-3.5 md:text-base"
      >
        <FileText
          className="size-4 text-white/80 transition-colors group-hover:text-white md:size-[18px]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        Resume
      </a>

      {withTalk && (
        <Link
          href={links.booking}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-4 py-2.5 text-sm font-bold tracking-tight text-[#1a0a2a] shadow-[0_0_22px_rgba(166,36,245,0.22)] transition-all duration-300 hover:-translate-y-0.5 md:px-5 md:py-3.5 md:text-base"
        >
          Wanna talk?
          <ArrowUpRight className="size-3.5 md:size-4" strokeWidth={2.5} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
