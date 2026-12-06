import type { Project } from "@/lib/projects";

/**
 * Draft store for the admin page.
 * The draft lives in this browser only — publishing means copying the
 * generated TypeScript back into src/lib/projects.ts.
 */

const STORAGE_KEY = "mithon-admin-projects-v1";

let snapshot: Project[] | null = null;
const listeners = new Set<() => void>();

function readStoredDraft(): Project[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Project[];
    }
  } catch {
    // A malformed draft falls back to the checked-in project data.
  }

  return null;
}

export function subscribeToDraft(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getDraftSnapshot(fallback: Project[]) {
  if (snapshot === null) {
    snapshot = readStoredDraft() ?? fallback;
  }
  return snapshot;
}

export function setDraftSnapshot(next: Project[]) {
  snapshot = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private mode or a full quota — editing still works in memory.
  }

  for (const listener of listeners) listener();
}

export function resetDraftSnapshot() {
  snapshot = null;

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing cached to clear.
  }

  for (const listener of listeners) listener();
}
