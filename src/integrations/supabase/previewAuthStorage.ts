// Auth storage for Supabase. Sessions are kept in localStorage on this site;
// there is no external editor or preview broker involved.

/** Storage accepted by Supabase's `auth.storage` option. */
export interface PreviewAuthStorage {
  getItem: (key: string) => string | null | Promise<string | null>;
  setItem: (key: string, value: string) => void | Promise<void>;
  removeItem: (key: string) => void | Promise<void>;
}

/** Undefined when the browser blocks storage, so Supabase keeps the session in memory. */
function safeLocalStorage(): Storage | undefined {
  try {
    const storage = localStorage;
    // Storage at quota still holds a session to restore, so probe with a read.
    storage.getItem("__sedition_storage_probe__");
    return storage;
  } catch {
    return undefined;
  }
}

/**
 * Auth storage for this site: plain localStorage. No session is ever shared
 * with, or brokered through, an external preview surface or editor.
 */
export function brokeredPreviewStorage(): PreviewAuthStorage | undefined {
  return safeLocalStorage();
}
