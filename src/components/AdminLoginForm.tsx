"use client";

import { useActionState, useState } from "react";
import { ArrowUpRight, Eye, EyeOff } from "lucide-react";
import { signIn, type LoginState } from "@/app/admin/actions";
import { adminLogin } from "@/lib/constants";

export default function AdminLoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(
    signIn,
    undefined,
  );
  const [visible, setVisible] = useState(false);

  return (
    <form action={action} className="mt-6 flex flex-col gap-3">
      <label className="flex flex-col gap-1.5">
        <span className="font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
          {adminLogin.passwordLabel}
        </span>

        <span className="flex items-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors focus-within:border-accent/50">
          <input
            type={visible ? "text" : "password"}
            name="password"
            required
            autoFocus
            autoComplete="current-password"
            className="min-w-0 flex-1 bg-transparent py-2.5 pl-3 text-sm text-white outline-none"
          />
          <button
            type="button"
            onClick={() => setVisible((value) => !value)}
            aria-label={
              visible ? adminLogin.hidePassword : adminLogin.showPassword
            }
            aria-pressed={visible}
            className="flex h-11 w-11 shrink-0 items-center justify-center text-white/45 transition-colors hover:text-white"
          >
            {visible ? (
              <EyeOff className="size-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Eye className="size-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </span>
      </label>

      {state?.error && (
        <p
          role="alert"
          className="rounded-lg border border-red-400/25 bg-red-500/10 px-3 py-2 text-xs leading-relaxed text-red-200"
        >
          {adminLogin.errors[state.error]}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#c770ff] bg-[linear-gradient(180deg,#b53bff_0%,#8b16db_100%)] px-4 py-2.5 text-sm font-bold text-[#1a0a2a] transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {pending ? adminLogin.pending : adminLogin.submit}
        <ArrowUpRight className="size-4" strokeWidth={2.25} aria-hidden="true" />
      </button>
    </form>
  );
}
