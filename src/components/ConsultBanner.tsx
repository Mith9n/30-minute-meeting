import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { links, person } from "@/lib/constants";

export default function ConsultBanner() {
  return (
    <section className="mt-14 overflow-hidden rounded-[32px] border border-[#c770ff]/25 bg-[linear-gradient(100deg,rgba(166,36,245,0.16)_0%,rgba(139,22,219,0.24)_58%,rgba(59,8,102,0.55)_100%)] p-6 shadow-[0_14px_44px_rgba(120,30,200,0.14)] sm:p-8">
      <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:gap-5">
          <Image
            src={links.avatar}
            alt={person.name}
            width={56}
            height={56}
            className="size-14 rounded-full border-2 border-white/25 object-cover"
          />
          <p className="font-display max-w-[520px] text-base leading-snug font-medium tracking-tight text-white sm:text-lg">
            Have a project in mind? Let&apos;s sit together for a 30-min free
            consultation
          </p>
        </div>

        <Link
          href={links.booking}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#1a0a2a] transition-transform duration-300 hover:-translate-y-0.5"
        >
          Sit with me
          <ArrowUpRight className="size-4" strokeWidth={2.25} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
