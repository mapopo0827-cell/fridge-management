import React from "react";
import { cn } from "@/shared/utils/style";
import type { LucideIcon } from "lucide-react";
import type { StrictHTMLProps, WithUnstableClassName } from "@/shared/designs/types";

export interface Props
  extends StrictHTMLProps<HTMLDivElement>,
  WithUnstableClassName {
  icon: LucideIcon;
  size?: number;
  iconColor?: string;
  bgColor?: string;
  strokeWidth?: number;
}

export const IconWrapper = React.forwardRef<HTMLDivElement, Props>(
  ({
    icon: Icon,
    size = 22,
    iconColor = "text-gray-600",
    bgColor = "bg-gray-100",
    strokeWidth = 2.5,
    unstableClassName,
    ...props
  }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "w-11 h-11 rounded-xl flex items-center justify-center shrink-0",
          bgColor,
          unstableClassName
        )}
        {...props}
      >
        <Icon size={size} className={iconColor} strokeWidth={strokeWidth} />
      </div>
    );
  }
);

IconWrapper.displayName = "IconWrapper";
