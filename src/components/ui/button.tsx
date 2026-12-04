import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-surface transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:pointer-events-none motion-reduce:transform-none",
  {
    variants: {
      variant: {
        default:
          "rounded-lg bg-brand-500 font-semibold text-white hover:bg-brand-600 active:scale-[0.98] disabled:bg-line disabled:text-ink-disabled",
        destructive:
          "rounded-lg bg-danger font-semibold text-white hover:bg-danger/90 active:scale-[0.98]",
        outline:
          "rounded-lg border border-line bg-surface font-semibold text-ink hover:border-ink",
        secondary:
          "rounded-lg bg-ink font-semibold text-white hover:bg-black active:scale-[0.98]",
        ghost: "rounded-full font-semibold text-ink hover:bg-surface-subtle",
        link: "font-semibold text-ink underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
