"use client";
import { clsx } from "clsx";
import React, { useId } from "react";

type Size = "default" | "sm";

export interface ToggleProps {
  label?:          string;
  supportingText?: string;
  checked?:        boolean;
  disabled?:       boolean;
  size?:           Size;
  onChange?:       (checked: boolean) => void;
  id?:             string;
  className?:      string;
}

export function Toggle({
  label,
  supportingText,
  checked  = false,
  disabled = false,
  size     = "default",
  onChange,
  id:      externalId,
  className,
}: ToggleProps) {
  const autoId = useId();
  const id     = externalId ?? autoId;
  const isSm   = size === "sm";

  return (
    <label
      htmlFor={id}
      className={clsx(
        "inline-flex items-start gap-3 select-none",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <input
        type="checkbox"
        role="switch"
        id={id}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only"
      />

      {/* Track + thumb */}
      <span
        aria-hidden
        className={clsx(
          "relative inline-flex shrink-0 items-center rounded-full transition-colors duration-200",
          isSm ? "w-7 h-4 p-0.5" : "w-10 h-6 p-1",
          checked
            ? disabled ? "bg-[#656c70]" : "bg-[#0b49ea]"
            : disabled ? "bg-[#d1d5d8]" : "bg-[#bfc4c8]",
        )}
      >
        <span
          className={clsx(
            "rounded-full bg-white shadow-sm transition-transform duration-200",
            isSm ? "w-3 h-3" : "w-4 h-4",
            checked
              ? isSm ? "translate-x-3" : "translate-x-4"
              : "translate-x-0",
          )}
        />
      </span>

      {/* Label text */}
      {(label || supportingText) && (
        <span className={clsx("flex flex-col", disabled && "opacity-50")}>
          {label && (
            <span className={clsx(
              "font-semibold text-[#1c1f22]",
              isSm ? "text-sm leading-5" : "text-base leading-6",
            )}>
              {label}
            </span>
          )}
          {supportingText && (
            <span className={clsx(
              "text-[#656c70] font-normal",
              isSm ? "text-sm leading-5" : "text-base leading-6",
            )}>
              {supportingText}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
