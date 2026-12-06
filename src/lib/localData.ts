import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Reads data/<name>.local.json at request time. Those files are gitignored,
 * so private data never enters the repo or a deploy. A missing or broken
 * file — the normal case anywhere but this laptop — returns the fallback.
 */
export function readLocalJson<T>(name: string, fallback: T): T {
  try {
    const file = path.join(process.cwd(), "data", `${name}.local.json`);
    const data: T = JSON.parse(readFileSync(file, "utf8"));
    return data;
  } catch {
    return fallback;
  }
}
