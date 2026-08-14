import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[0.75rem] border border-dashed border-border-subtle bg-surface/35 px-6 py-14 text-center",
        className,
      )}
      role="status"
    >
      <div className="flex size-11 items-center justify-center rounded-[0.625rem] bg-surface-raised text-muted-foreground shadow-sm">
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <div className="flex max-w-md flex-col gap-1.5">
        <p className="text-sm font-semibold tracking-[-0.01em] text-foreground">{title}</p>
        {description && <p className="text-sm leading-6 text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}
