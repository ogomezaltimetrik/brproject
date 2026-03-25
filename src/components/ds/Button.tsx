"use client";
import { clsx } from "clsx";
import { IconLoader } from "@/components/ds/icons";
import React from "react";

type Variant = "primary" | "secondary" | "tertiary" | "destructive" | "link"
             | "ghost"   // alias → tertiary
             | "danger"; // alias → destructive

type Size = "xs" | "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:   Variant;
  size?:      Size;
  loading?:   boolean;
  iconLeft?:  React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-1 font-semibold rounded transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap min-w-[72px]";

// Map aliases to canonical variants
function resolveVariant(v: Variant): "primary" | "secondary" | "tertiary" | "destructive" | "link" {
  if (v === "ghost")  return "tertiary";
  if (v === "danger") return "destructive";
  return v;
}

const variants = {
  primary:
    "bg-[#0b49ea] text-white hover:bg-[#0f3db5] active:bg-[#082485] focus-visible:ring-[#0b49ea]",
  secondary:
    "bg-white text-[#656c70] border border-[#656c70] hover:bg-[#f2f4f5] focus-visible:ring-[#656c70]",
  tertiary:
    "bg-[#f2f4f5] text-[#0b49ea] hover:bg-[#e7f1fc] focus-visible:ring-[#0b49ea]",
  destructive:
    "bg-[#cc2330] text-white hover:bg-[#a81c28] active:bg-[#85151f] focus-visible:ring-[#cc2330]",
  link:
    "bg-transparent text-[#0b49ea] underline underline-offset-2 hover:text-[#0b309d] focus-visible:ring-[#0b49ea] min-w-0",
};

// Figma default (md): px-8 py-6, 14px semibold, border-radius 4px → ~36px tall
const sizes: Record<Size, string> = {
  xs: "px-1.5 py-1   text-xs  h-7",
  sm: "px-2   py-1   text-sm  h-8",
  md: "px-2   py-1.5 text-sm  h-9",
  lg: "px-3   py-2   text-sm  h-11",
  xl: "px-4   py-2   text-base h-12",
};

export function Button({
  variant   = "primary",
  size      = "md",
  loading   = false,
  iconLeft,
  iconRight,
  fullWidth = false,
  children,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const canonical = resolveVariant(variant);

  return (
    <button
      className={clsx(
        base,
        variants[canonical],
        canonical !== "link" && sizes[size],
        fullWidth && "w-full",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <IconLoader className="w-4 h-4 animate-spin shrink-0" />
      ) : iconLeft ? (
        <span className="w-4 h-4 flex items-center shrink-0">{iconLeft}</span>
      ) : null}
      {children}
      {!loading && iconRight && (
        <span className="w-4 h-4 flex items-center shrink-0">{iconRight}</span>
      )}
    </button>
  );
}
