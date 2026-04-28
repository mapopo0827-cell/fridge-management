import * as React from "react";
import { cn } from "@/shared/utils/style";
import type { StrictHTMLProps, WithUnstableClassName } from "@/shared/designs/types";

interface Props
    extends StrictHTMLProps<HTMLDivElement>,
    WithUnstableClassName { }

export const CardHeader = React.forwardRef<HTMLDivElement, Props>(
    ({ unstableClassName, ...props }, ref) => (
        <div ref={ref} className={cn("flex flex-col space-y-2 p-7", unstableClassName)} {...props} />
    )
);

CardHeader.displayName = "CardHeader";
