import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/utils/style";
import { buttonVariants } from "@/shared/designs/variants/button";
import type { StrictButtonProps, WithAsChild, WithUnstableClassName } from "@/shared/designs/types";

export interface Props
  extends StrictButtonProps,
  VariantProps<typeof buttonVariants>,
  WithAsChild,
  WithUnstableClassName { }

export const Button = React.forwardRef<HTMLButtonElement, Props>(
  ({ unstableClassName, variant, intent, size, fullWidth, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, intent, size, fullWidth }), unstableClassName)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";