import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Read and normalize the `user` item from localStorage.
// Supports two shapes stored in the app during development/production:
// 1) Flat shape: { username, fullName, isAuthenticated }
// 2) Nested shape returned by some backends: { user: { id, full_name, email, ... }, isAuthenticated }
export function getStoredUser(): Record<string, any> {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return {};
    const parsed = JSON.parse(raw);

    // If the stored object has a `user` key, prefer that nested object
    if (parsed && typeof parsed === "object" && parsed.user) {
      const nested = parsed.user;
      // normalize common field names
      return {
        // prefer camelCase fullName, fall back to snake_case full_name
        fullName: nested.fullName || nested.full_name || nested.full_name?.toString() || undefined,
        username: nested.username || nested.email || undefined,
        email: nested.email || undefined,
        id: nested.id || undefined,
        isAuthenticated: parsed.isAuthenticated ?? nested.isAuthenticated ?? false,
        // include raw nested for any other usages
        _raw: nested,
      };
    }

    // Otherwise assume flat shape
    return {
      fullName: parsed.fullName || parsed.full_name || undefined,
      username: parsed.username || parsed.email || undefined,
      email: parsed.email || undefined,
      id: parsed.id || undefined,
      isAuthenticated: parsed.isAuthenticated ?? false,
      _raw: parsed,
    };
  } catch (e) {
    return {};
  }
}
