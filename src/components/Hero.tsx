"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Send } from "lucide-react";
import { bookingPage, links } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/icons";

const item = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: reduceMotion
        ? {}
        : { staggerChildren: 0.09, delayChildren: 0.1 },
    },
  };

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="flex w-full flex-col items-center text-center"
    >
      {/* Badge */}
      <motion.div
        variants={item}
        className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 backdrop-blur-md"
      >
        <span className="pulse-dot size-2 rounded-full bg-accent" />
        <span className="font-mono text-[11px] tracking-[0.14em] text-white/80 uppercase">
          {bookingPage.badge}
        </span>
      </motion.div>

      {/* Heading + avatar */}
      <motion.h1
        variants={item}
        className="font-display mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[44px] leading-[1.05] font-medium tracking-tight text-white sm:text-6xl md:mt-8 md:text-[88px] lg:text-[96px]"
      >
        <span>{bookingPage.headingLead}</span>
        <span className="text-accent">
          {bookingPage.headingHighlight}
        </span>
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-[linear-gradient(140deg,#c770ff,#8b16db_55%,#3b0764)] p-[2px] shadow-[0_0_22px_rgba(166,36,245,0.18)] md:size-[72px]">
          <Image
            src={links.avatar}
            alt={bookingPage.avatarAlt}
            width={72}
            height={72}
            priority
            className="size-full rounded-full object-cover"
          />
        </span>
      </motion.h1>

      {/* Description */}
      <motion.p
        variants={item}
        className="mt-6 max-w-[820px] text-base leading-relaxed text-white/85 sm:text-lg md:text-[22px]"
      >
        {bookingPage.description}
      </motion.p>

      {/* Info pill */}
      <motion.div
        variants={item}
        className="mt-7 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2.5 backdrop-blur-md md:px-5"
      >
        <span className="font-mono text-[11px] text-white/70 md:text-xs">
          {bookingPage.pill.left}
        </span>
        <span className="size-1 rounded-full bg-white/30" aria-hidden="true" />
        <span className="font-mono text-[11px] font-bold text-accent md:text-xs">
          {bookingPage.pill.right}
        </span>
      </motion.div>

      {/* Contact line */}
      <motion.p
        variants={item}
        className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-muted md:text-base"
      >
        <span>{bookingPage.contactLead}</span>
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-[rgba(37,211,102,0.15)] px-2.5 py-0.5 text-[#4ADE80] transition-colors hover:bg-[rgba(37,211,102,0.25)] hover:text-[#6EE7A0]"
        >
          <WhatsAppIcon className="size-3.5" />
          WhatsApp
        </a>
        <span>or</span>
        <a
          href={links.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-[rgba(56,170,235,0.15)] px-2.5 py-0.5 text-[#5BC0F8] transition-colors hover:bg-[rgba(56,170,235,0.25)] hover:text-[#7DD3FC]"
        >
          <Send className="size-3.5" strokeWidth={2} aria-hidden="true" />
          Telegram
        </a>
      </motion.p>
    </motion.section>
  );
}
