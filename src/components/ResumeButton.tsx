import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { links } from "@/lib/constants";

export default function ResumeButton({
  withTalk = false,
  light = true,
}: {
  withTalk?: boolean;
  light?: boolean;
}) {
  const resumeClass = light
    ? "group inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/85 px-4 py-2.5 text-sm font-bold tracking-tight text-ink backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 md:px-6 md:py-3.5 md:text-base"
    : "group inline-flex items-center gap-2 rounded-full border border-line bg-[#f3eff8] px-4 py-2.5 text-sm font-bold tracking-tight text-ink backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:bg-[#f3eff8] hover:shadow-[0_0_22px_rgba(166,36,245,0.16)] md:px-6 md:py-3.5 md:text-base";

  const iconClass = light
    ? "size-4 text-ink/70 transition-colors group-hover:text-ink md:size-[18px]"
    : "size-4 text-ink/80 transition-colors group-hover:text-ink md:size-[18px]";

  const talkClass = light
    ? "inline-flex items-center gap-1.5 plum-gradient rounded-full px-4 py-2.5 text-sm font-bold tracking-tight text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 md:px-5 md:py-3.5 md:text-base"
    : "inline-flex items-center gap-1.5 rounded-full border border-white/10 plum-gradient px-4 py-2.5 text-sm font-bold tracking-tight text-white shadow-[0_0_22px_rgba(166,36,245,0.22)] transition-all duration-300 hover:-translate-y-0.5 md:px-5 md:py-3.5 md:text-base";

  return (
    <div className="fixed top-5 right-5 z-40 flex items-center gap-2 md:top-6 md:right-6 md:gap-3">
      <a
        href={links.resume}
        target="_blank"
        rel="noopener noreferrer"
        className={resumeClass}
      >
        <FileText className={iconClass} strokeWidth={1.75} aria-hidden="true" />
        Resume
      </a>

      {withTalk && (
        <Link href={links.booking} className={talkClass}>
          Wanna talk?
          <ArrowUpRight
            className="size-3.5 md:size-4"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}
