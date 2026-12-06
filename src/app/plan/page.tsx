import type { Metadata } from "next";
import PlanLinkCard from "@/components/ui/PlanLinkCard";
import { planPages } from "@/lib/planPages";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function PlanIndexPage() {
  return (
    <main className="pt-24">
      <section className="px-6 pb-24 pt-24 lg:px-12">
        <span className="mb-1 block text-xs text-orange-400">private</span>
        <h1 className="mb-3 font-heading text-5xl text-foreground">Plans</h1>
        <p className="mb-16 max-w-xl text-sm leading-relaxed text-foreground/45">
          everything i&apos;m planning, one page each.
        </p>

        <div role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {planPages.map((plan) => (
            <PlanLinkCard key={plan.href} plan={plan} />
          ))}
        </div>
      </section>
    </main>
  );
}
