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

  return (
    <Card className={cn("flex flex-col gap-1 p-4 sm:p-5", className)}>
      {isLoading ? (
        <Skeleton className="h-10 w-16" />
      ) : (
        <p className="font-display text-[2.5rem] font-extrabold leading-none tabular-nums text-foreground">{value}</p>
      )}
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="size-3.5 shrink-0" />
        {label}
      </p>
      {!isLoading && trend && (
        <p
          className={cn(
            "mt-1 inline-flex items-center gap-1 text-xs font-medium",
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
