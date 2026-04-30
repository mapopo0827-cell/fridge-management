import * as React from "react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/utils/style";
import type { StrictHTMLProps, WithUnstableClassName } from "@/shared/designs/types";
import { containerVariants } from "@/shared/designs/variants/container";

export interface Props
    extends StrictHTMLProps<HTMLDivElement>,
    VariantProps<typeof containerVariants>,
    WithUnstableClassName { }

export const Container = React.forwardRef<HTMLDivElement, Props>(
    ({ size, center, tone, unstableClassName, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(containerVariants({ size, center, tone }), unstableClassName)}
            {...props}
        />
    )
);

Container.displayName = "Container";