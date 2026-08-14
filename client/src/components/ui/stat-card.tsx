import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Card } from "./card";
import { Skeleton } from "./skeleton";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  className?: string;
  isLoading?: boolean;
}

export function StatCard({ label, value, icon: Icon, trend, className, isLoading }: StatCardProps) {
  const isPositive = trend ? trend.value >= 0 : null;

  if (isLoading) {
    return (
      <Card className={cn("p-5 sm:p-6", className)}>
        <div className="flex items-start justify-between">
          <p className="text-sm text-muted-foreground">{label}</p>
          <div className="flex size-9 items-center justify-center rounded-[0.625rem] bg-accent-600/10 text-accent-600 dark:bg-accent-400/10 dark:text-accent-400">
            <Icon className="size-4" />
          </div>
        </div>
        <Skeleton className="mt-4 h-8 w-16" />
      </Card>
    );
  }

  return (
    <Card className={cn("p-5 sm:p-6", className)}>
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <div className="flex size-9 items-center justify-center rounded-[0.625rem] bg-accent-600/10 text-accent-600 dark:bg-accent-400/10 dark:text-accent-400">
          <Icon className="size-4" />
        </div>
      </div>
      <p className="mt-4 text-[1.75rem] font-semibold leading-none tracking-[-0.04em] tabular-nums text-foreground">{value}</p>
      {trend && (
        <p
          className={cn(
            "mt-2 inline-flex items-center gap-1 text-xs font-medium",
            isPositive ? "text-correct-600 dark:text-correct-500" : "text-incorrect-600 dark:text-incorrect-500",
          )}
        >
          {isPositive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
          {Math.abs(trend.value)}% {trend.label}
        </p>
      )}
    </Card>
  );
}
