import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import BackgroundGlow from "@/components/BackgroundGlow";
import DockNav from "@/components/DockNav";
import AdminStudio from "@/components/AdminStudio";
import { signOut } from "@/app/admin/actions";
import { adminPage, links } from "@/lib/constants";
import { hasAdminSession } from "@/lib/adminAuth";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: adminPage.seoTitle,
  robots: { index: false, follow: false },
  alternates: { canonical: links.admin },
};

export default async function AdminPage() {
  if (!(await hasAdminSession())) {
    redirect(links.adminLogin);
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden pb-32 md:pb-24">
      <BackgroundGlow />
      <DockNav />

      <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col px-5 pt-24 sm:px-6 sm:pt-28 md:pt-32">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase sm:text-[11px]">
            {adminPage.kicker}
          </p>

          <form action={signOut}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-white/60 uppercase transition-colors hover:border-white/25 hover:text-white"
            >
              <LogOut className="size-3" strokeWidth={2} aria-hidden="true" />
              {adminPage.signOut}
            </button>
          </form>
        </div>

        <h1 className="font-display mt-4 max-w-[820px] text-[30px] leading-[1.12] font-medium tracking-tight text-white sm:text-[44px] md:text-[56px]">
          {adminPage.title}{" "}
          <span className="text-accent">{adminPage.highlight}</span>
        </h1>

        <p className="mt-5 max-w-[640px] text-sm leading-relaxed text-muted sm:text-base">
          {adminPage.intro}
        </p>

        <p className="mt-3 font-mono text-[10px] tracking-[0.12em] text-white/35 uppercase">
          {adminPage.sessionNote}
        </p>

        <AdminStudio initialProjects={projects} />
      </div>
    </main>
  );
}
