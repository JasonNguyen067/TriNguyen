/** only same-site paths — "//evil.com" would send the browser off the site */
export function safeNext(value: string | undefined, fallback = "/tracker"): string {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : fallback;
}
