import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function SideHustlePlanPage() {
  return (
    <main className="pt-24">
      <section className="px-6 pb-24 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">
          Side Hustle / Skills Plans
        </h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          what i&apos;m building on the side and the skills it takes.
        </p>

        <p className="text-xs text-foreground/45">nothing here yet</p>
      </section>
    </main>
  );
}
