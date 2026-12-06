"use client";

import { useEffect, useRef, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { bookingPage, colors, links } from "@/lib/constants";

const NAMESPACE = "30min";

export default function BookingCard() {
  const [ready, setReady] = useState(false);
  const readyRef = useRef(false);

  useEffect(() => {
    readyRef.current = false;
    let cancelled = false;

    // Fallback so the skeleton never gets stuck if the embed event never fires.
    const fallback = window.setTimeout(() => {
      if (!cancelled && !readyRef.current) setReady(true);
    }, 8000);

    (async () => {
      try {
        const cal = await getCalApi({ namespace: NAMESPACE });
        cal("ui", {
          theme: "dark",
          layout: "month_view",
          hideEventTypeDetails: false,
          styles: { branding: { brandColor: colors.accent } },
        });
        cal("on", {
          action: "linkReady",
          callback: () => {
            readyRef.current = true;
            if (!cancelled) setReady(true);
          },
        });
      } catch {
        // Leave the skeleton in place; the fallback timer takes over.
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
    };
  }, []);

  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
      className="mt-10 w-full max-w-[1180px] rounded-[28px] border border-white/[0.08] bg-surface p-4 shadow-[0_10px_40px_rgba(120,30,200,0.14)] sm:p-6 md:mt-12 md:rounded-[40px] md:p-9"
    >
      <p className="text-center font-mono text-[10px] tracking-[0.18em] text-muted uppercase md:text-[11px]">
        {bookingPage.embedNote}
      </p>

      <div className="relative mt-4 h-[620px] overflow-hidden rounded-[20px] border border-white/[0.06] bg-surface sm:h-[660px] md:h-[720px] md:rounded-[28px]">
        <Cal
          namespace={NAMESPACE}
          calLink={links.calLink}
          config={{ theme: "dark", layout: "month_view" }}
          className="h-full w-full"
          style={{ width: "100%", height: "100%", overflow: "auto" }}
        />

        {/* Loading skeleton */}
        <div
          aria-hidden={ready}
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-surface px-6 transition-opacity duration-700 ${
            ready ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex w-full max-w-md flex-col gap-3">
            <div className="h-10 w-2/3 animate-pulse rounded-2xl bg-white/[0.07]" />
            <div className="h-3 w-full animate-pulse rounded-full bg-white/[0.05]" />
            <div className="h-3 w-5/6 animate-pulse rounded-full bg-white/[0.05]" />
            <div className="mt-4 grid grid-cols-7 gap-2">
              {Array.from({ length: 21 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square animate-pulse rounded-lg bg-white/[0.04]"
                  style={{ animationDelay: `${i * 40}ms` }}
                />
              ))}
            </div>
          </div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">
            {bookingPage.loadingLabel}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
        <p className="flex min-w-0 items-center gap-2 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-muted uppercase md:text-[11px]">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          {bookingPage.footerLeft}
        </p>
        <a
          href={links.calDirect}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap text-muted uppercase transition-colors hover:text-accent md:text-[11px]"
        >
          {bookingPage.footerRight}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  );
}
