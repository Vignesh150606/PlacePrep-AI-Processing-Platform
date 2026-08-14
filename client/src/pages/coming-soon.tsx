import { Link } from "@tanstack/react-router";
import { ArrowLeft, Construction } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

interface ComingSoonPageProps {
  title: string;
}

export function ComingSoonPage({ title }: ComingSoonPageProps) {
  return (
    <div className="flex flex-col gap-6">
      <header className="border-b border-border-subtle pb-6">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">In progress</p>
        <h1 className="text-2xl font-semibold tracking-[-0.04em] text-foreground">{title}</h1>
      </header>
      <EmptyState
        icon={Construction}
        title="This workspace is still being built"
        description="There isn't anything to show here yet. Return to your dashboard to continue preparing with the tools that are ready today."
        action={<Button asChild variant="secondary" size="sm"><Link to="/"><ArrowLeft className="size-4" /> Back to dashboard</Link></Button>}
      />
    </div>
  );
}
