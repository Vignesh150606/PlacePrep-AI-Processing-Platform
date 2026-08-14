import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[0.625rem] text-sm font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 active:translate-y-px",
  {
    variants: {
      variant: {
        primary:
          "bg-accent-600 text-white shadow-sm shadow-accent-600/20 hover:bg-accent-700 hover:shadow-accent-600/25 dark:bg-accent-500 dark:hover:bg-accent-400",
        secondary:
          "border border-border bg-surface-raised text-foreground shadow-sm hover:border-accent-200 hover:bg-surface",
        ghost: "text-muted-foreground hover:bg-surface-raised hover:text-foreground",
        outline: "border border-border bg-transparent text-foreground hover:border-accent-200 hover:bg-surface-raised",
        destructive: "bg-incorrect-500 text-white shadow-sm shadow-incorrect-500/20 hover:bg-incorrect-600",
        link: "text-accent-600 underline-offset-4 hover:underline dark:text-accent-400",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-4",
        lg: "h-11 px-6 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
