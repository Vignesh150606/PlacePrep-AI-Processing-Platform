import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[0.6875rem] font-semibold leading-4 tracking-[0.01em]",
  {
    variants: {
      variant: {
        neutral: "border-border-subtle bg-surface text-muted-foreground",
        accent: "border-accent-200/60 bg-accent-50 text-accent-700 dark:border-accent-400/20 dark:bg-accent-600/15 dark:text-accent-400",
        correct: "border-correct-500/20 bg-correct-500/10 text-correct-600 dark:text-correct-500",
        incorrect: "border-incorrect-500/20 bg-incorrect-500/10 text-incorrect-600 dark:text-incorrect-500",
        warning: "border-warning-500/20 bg-warning-500/10 text-warning-600 dark:text-warning-500",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

const DIFFICULTY_VARIANT = {
  easy: "correct",
  medium: "warning",
  hard: "incorrect",
} as const;

export function DifficultyBadge({ difficulty }: { difficulty: "easy" | "medium" | "hard" }) {
  return (
    <Badge variant={DIFFICULTY_VARIANT[difficulty]} className="capitalize">
      {difficulty}
    </Badge>
  );
}
