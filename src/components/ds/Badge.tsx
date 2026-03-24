import { clsx } from "clsx";
import React from "react";

type BadgeVariant = "default" | "success" | "warning" | "error" | "info" | "navy" | "orange" | "teal";
type BadgeSize    = "sm" | "md" | "lg";

interface BadgeProps {
  variant?: BadgeVariant;
  size?:    BadgeSize;
  dot?:     boolean;
  children: React.ReactNode;
  className?:string;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-neutral-100 text-neutral-700 border border-neutral-200",
  success: "bg-[#E8F5ED] text-[#1E8B3D] border border-[#1E8B3D]/20",
  warning: "bg-[#FEF6E7] text-[#B87A00] border border-[#F5A623]/20",
  error:   "bg-[#FCEBED] text-[#D0021B] border border-[#D0021B]/20",
  info:    "bg-[#E5F1FC] text-[#0072CE] border border-[#0072CE]/20",
  navy:    "bg-[#003057] text-white border border-[#003057]",
  orange:  "bg-[#E8612C] text-white border border-[#E8612C]",
  teal:    "bg-[#00A3A1] text-white border border-[#00A3A1]",
};

const dotColors: Record<BadgeVariant, string> = {
  default: "bg-neutral-500",
  success: "bg-[#1E8B3D]",
  warning: "bg-[#F5A623]",
  error:   "bg-[#D0021B]",
  info:    "bg-[#0072CE]",
  navy:    "bg-white",
  orange:  "bg-white",
  teal:    "bg-white",
};

const sizes: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-xs",
  lg: "px-3 py-1 text-sm",
};

export function Badge({
  variant = "default",
  size = "md",
  dot = false,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 font-medium rounded-full whitespace-nowrap",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && (
        <span
          className={clsx("w-1.5 h-1.5 rounded-full flex-shrink-0", dotColors[variant])}
        />
      )}
      {children}
    </span>
  );
}
