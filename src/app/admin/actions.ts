"use server";

import { redirect } from "next/navigation";
import {
  endAdminSession,
  isAdminConfigured,
  passwordMatches,
  startAdminSession,
} from "@/lib/adminAuth";

export type LoginState = { error: "invalid" | "not-configured" } | undefined;

/** A wrong guess costs a little time, so guessing is not free. */
const FAILED_ATTEMPT_DELAY_MS = 400;

export async function signIn(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return { error: "not-configured" };
  }

  const password = String(formData.get("password") ?? "");

  if (!password || !passwordMatches(password)) {
    await new Promise((resolve) => setTimeout(resolve, FAILED_ATTEMPT_DELAY_MS));
    return { error: "invalid" };
  }

  await startAdminSession();
  redirect("/admin");
}

export async function signOut() {
  await endAdminSession();
  redirect("/admin/login");
}
