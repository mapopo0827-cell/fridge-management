import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { type VariantProps } from "class-variance-authority";
import { Check, Pencil, Trash2, TriangleAlert } from "lucide-react";
import { cn } from "@/shared/utils/style";
import { buttonVariants } from "@/shared/designs/variants/button";
import type { StrictButtonProps, WithAsChild, WithUnstableClassName } from "@/shared/designs/types";

type ButtonVariantProps = VariantProps<typeof buttonVariants>;
type ButtonIntent = NonNullable<ButtonVariantProps["intent"]>;

const ICON_SIZE_BY_BUTTON_SIZE: Record<NonNullable<ButtonVariantProps["size"]>, number> = {
  sm: 14,
  md: 16,
  lg: 18,
  icon: 18,
};

const INTENT_ICON_MAP: Partial<Record<ButtonIntent, React.ComponentType<{ size?: number; className?: string }>>> = {
  edit: Pencil,
  success: Check,
  warning: TriangleAlert,
  danger: Trash2,
  delete: Trash2,
};

export interface Props
  extends StrictButtonProps,
  ButtonVariantProps,
  WithAsChild,
  WithUnstableClassName {
  icon?: React.ReactNode;
  iconPosition?: "left";
  withIntentIcon?: boolean;
}

function renderIcon(icon: React.ReactNode, iconSize: number): React.ReactNode {
  if (!React.isValidElement(icon)) {
    return <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>;
  }

  const className = cn("shrink-0", (icon.props as { className?: string }).className);
  return React.cloneElement(icon, {
    className,
    size: (icon.props as { size?: number }).size ?? iconSize,
    'aria-hidden': true,
  } as React.HTMLAttributes<HTMLElement>);
}

export const Button = React.forwardRef<HTMLButtonElement, Props>(
  (
    {
      unstableClassName,
      variant,
      intent,
      size = "md",
      fullWidth,
      asChild = false,
      icon,
      iconPosition = "left",
      withIntentIcon = false,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const resolvedSize = size ?? "md";
    const iconSize = ICON_SIZE_BY_BUTTON_SIZE[resolvedSize];
    const intentIcon = intent ? INTENT_ICON_MAP[intent] : undefined;
    const resolvedIcon = icon ?? (withIntentIcon && intentIcon ? React.createElement(intentIcon, { size: iconSize }) : null);

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, intent, size, fullWidth }), unstableClassName)}
        {...props}
      >
        {resolvedIcon && iconPosition === "left" ? renderIcon(resolvedIcon, iconSize) : null}
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";