import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import BackgroundGlow from "@/components/BackgroundGlow";
import AdminLoginForm from "@/components/AdminLoginForm";
import { adminLogin, links } from "@/lib/constants";
import { hasAdminSession } from "@/lib/adminAuth";

export const metadata: Metadata = {
  title: adminLogin.seoTitle,
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await hasAdminSession()) {
    redirect(links.admin);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-20">
      <BackgroundGlow />

      <div className="relative z-10 w-full max-w-[420px]">
        <div className="rounded-3xl border border-white/8 bg-surface/85 p-6 shadow-[0_16px_44px_rgba(120,30,200,0.15)] backdrop-blur-md sm:p-8">
          <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10">
            <Lock className="size-5 text-accent" strokeWidth={1.75} aria-hidden="true" />
          </span>

          <p className="mt-5 font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
            {adminLogin.kicker}
          </p>

          <h1 className="font-display mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
            {adminLogin.title}{" "}
            <span className="text-accent">{adminLogin.highlight}</span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {adminLogin.intro}
          </p>

          <AdminLoginForm />

          <Link
            href={links.home}
            className="mt-6 inline-block font-mono text-[10px] tracking-[0.12em] text-white/45 uppercase transition-colors hover:text-white"
          >
            {adminLogin.backHome}
          </Link>
        </div>
      </div>
    </main>
  );
}
