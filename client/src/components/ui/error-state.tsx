import { AlertTriangle } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this content. Please try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-[0.75rem] border border-incorrect-500/20 bg-incorrect-500/[0.045] px-6 py-14 text-center",
        className,
      )}
      role="alert"
    >
      <div className="flex size-11 items-center justify-center rounded-[0.625rem] bg-incorrect-500/10 text-incorrect-600 dark:text-incorrect-500">
        <AlertTriangle className="size-5" aria-hidden="true" />
      </div>
      <div className="flex max-w-md flex-col gap-1.5">
        <p className="text-sm font-semibold tracking-[-0.01em] text-foreground">{title}</p>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {onRetry && <Button variant="secondary" size="sm" onClick={onRetry}>Try again</Button>}
    </div>
  );
}
