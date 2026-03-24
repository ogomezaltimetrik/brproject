"use client";
import { clsx } from "clsx";
import { Loader2 } from "lucide-react";
import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "link";
type Size    = "xs" | "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  Variant;
  size?:     Size;
  loading?:  boolean;
  iconLeft?: React.ReactNode;
  iconRight?:React.ReactNode;
  fullWidth?:boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-md transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#003057] text-white hover:bg-[#004a85] active:bg-[#002440] focus-visible:ring-[#003057]",
  secondary:
    "bg-white text-[#003057] border border-[#003057] hover:bg-[#E5EFF5] active:bg-[#CCDFEC] focus-visible:ring-[#003057]",
  ghost:
    "bg-transparent text-[#003057] hover:bg-[#E5EFF5] active:bg-[#CCDFEC] focus-visible:ring-[#003057]",
  danger:
    "bg-[#D0021B] text-white hover:bg-[#a80015] active:bg-[#800010] focus-visible:ring-[#D0021B]",
  link:
    "bg-transparent text-[#003057] underline underline-offset-2 hover:text-[#E8612C] focus-visible:ring-[#003057] p-0",
};

const sizes: Record<Size, string> = {
  xs: "px-3 py-1.5 text-xs h-7",
  sm: "px-3.5 py-2 text-sm h-8",
  md: "px-4 py-2.5 text-sm h-9",
  lg: "px-5 py-3 text-base h-11",
  xl: "px-6 py-3.5 text-base h-12",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  iconLeft,
  iconRight,
  fullWidth = false,
  children,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        base,
        variants[variant],
        variant !== "link" && sizes[size],
        fullWidth && "w-full",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : iconLeft ? (
        <span className="w-4 h-4 flex items-center">{iconLeft}</span>
      ) : null}
      {children}
      {!loading && iconRight && (
        <span className="w-4 h-4 flex items-center">{iconRight}</span>
      )}
    </button>
  );
}
