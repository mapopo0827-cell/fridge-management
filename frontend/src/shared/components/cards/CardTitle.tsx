import * as React from "react";
import { cn } from "@/shared/utils/style";
import type { StrictHTMLProps, WithUnstableClassName } from "@/shared/designs/types";

interface Props
    extends StrictHTMLProps<HTMLHeadingElement>,
    WithUnstableClassName { }

export const CardTitle = React.forwardRef<HTMLHeadingElement, Props>(
    ({ unstableClassName, ...props }, ref) => (
        <h3 ref={ref} className={cn("text-lg font-semibold leading-none tracking-tight", unstableClassName)} {...props} />
    )
);

CardTitle.displayName = "CardTitle";
