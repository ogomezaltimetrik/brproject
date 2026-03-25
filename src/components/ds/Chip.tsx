"use client";
import { clsx } from "clsx";
import React from "react";
import { IconClose } from "@/components/ds/icons";

type Size  = "default" | "sm";
type Color = "grey" | "white";

export interface ChipProps {
  label:      string;
  size?:      Size;
  color?:     Color;
  selected?:  boolean;
  icon?:      React.ReactNode;
  onRemove?:  () => void;
  onClick?:   () => void;
  className?: string;
}

export function Chip({
  label,
  size     = "default",
  color    = "grey",
  selected = false,
  icon,
  onRemove,
  onClick,
  className,
}: ChipProps) {
  const isSmall = size === "sm";

  const containerBase = clsx(
    "relative inline-flex items-center rounded-[8px] p-1 transition-colors duration-100 select-none focus:outline-none",
    !isSmall && "h-8",
    // Border + background
    selected
      ? clsx(
          "bg-[#e7f1fc]",
          isSmall ? "border border-[#0b49ea]" : "border-2 border-[#0b49ea]",
        )
      : clsx(
          color === "white" ? "bg-white" : "bg-[#f6f7f8]",
          "border border-[#d6dade]",
          !!onClick && "hover:bg-[#f2f4f5] hover:border-[#6ca5fe] cursor-pointer",
        ),
    className,
  );

  const labelClass = clsx(
    "px-1 whitespace-nowrap font-semibold",
    isSmall ? "text-xs leading-4" : "text-sm leading-5",
    selected ? "text-[#0f3db5]" : "text-[#001f5a]",
  );

  const iconWrap = clsx(
    "flex items-center justify-center shrink-0",
    isSmall ? "w-4 h-4" : "w-6 h-6",
  );

  const closeWrap = clsx(
    "flex items-center justify-center rounded-[4px] p-0.5 shrink-0 hover:bg-black/10 transition-colors",
    isSmall ? "w-4 h-4" : "w-6 h-6",
  );

  const inner = (
    <>
      {icon && (
        <span className={iconWrap}>{icon}</span>
      )}
      <span className={labelClass}>{label}</span>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          className={closeWrap}
          aria-label={`Remove ${label}`}
        >
          <IconClose className={isSmall ? "w-3 h-3" : "w-4 h-4"} />
        </button>
      )}
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={containerBase}>
        {inner}
      </button>
    );
  }

  return (
    <div className={containerBase}>
      {inner}
    </div>
  );
}
