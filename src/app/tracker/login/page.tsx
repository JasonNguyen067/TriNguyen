type LoginPageProps = {
  searchParams: Promise<{ error?: string; next?: string }>;
};

export default async function TrackerLoginPage({ searchParams }: LoginPageProps) {
  const { error, next = "/tracker" } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <form
        action="/api/tracker/login"
        method="post"
        className="w-full max-w-sm rounded-xl border border-border bg-background p-8"
      >
        <h1 className="mb-2 font-heading text-3xl text-foreground">Private</h1>
        <p className="mb-8 text-xs leading-relaxed text-foreground/45">
          private. password required.
        </p>

        <input type="hidden" name="next" value={next} />

        <input
          type="password"
          name="password"
          autoFocus
          autoComplete="current-password"
          aria-label="Password"
          className="w-full rounded-lg border border-border bg-background-elevated px-4 py-3 text-sm text-foreground outline-none focus:border-orange-500/60"
        />

        {error && (
          <p className="mt-3 text-xs text-orange-400">that&apos;s not it.</p>
        )}

        <button
          type="submit"
          className="mt-6 w-full rounded-lg border border-orange-500/40 px-4 py-3 text-[11px] uppercase tracking-wider text-orange-400 transition-colors hover:bg-orange-500/10"
        >
          Unlock
        </button>
      </form>
    </main>
  );
}
