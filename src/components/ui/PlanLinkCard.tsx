import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PlanPage } from "@/types/planPage";

type PlanLinkCardProps = {
  plan: PlanPage;
};

export default function PlanLinkCard({ plan }: PlanLinkCardProps) {
  return (
    <Link
      href={plan.href}
      role="listitem"
      className="group block rounded-xl border border-border bg-background p-6 transition-colors hover:bg-background-elevated"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-2xl text-foreground">{plan.title}</h2>
        <ArrowRight className="h-4 w-4 text-orange-400 transition-transform group-hover:translate-x-0.5" />
      </div>
      <p className="mt-2 text-xs leading-relaxed text-foreground/45">
        {plan.blurb}
      </p>
    </Link>
  );
}
