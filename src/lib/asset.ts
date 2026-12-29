const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function asset(path: string): string {
  return `${BASE}/${path.replace(/^\//, "")}`;
}
