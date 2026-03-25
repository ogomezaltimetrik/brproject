"use client";
import { clsx } from "clsx";
import React, { useId, useRef, useEffect } from "react";
import { IconCheck, IconMinus } from "@/components/ds/icons";

type Size = "sm" | "lg"; // 18px | 24px

export interface CheckboxProps {
  label?:          string;
  supportingText?: string;
  checked?:        boolean;
  indeterminate?:  boolean;
  disabled?:       boolean;
  size?:           Size;
  onChange?:       (checked: boolean) => void;
  id?:             string;
  className?:      string;
}

export function Checkbox({
  label,
  supportingText,
  checked       = false,
  indeterminate = false,
  disabled      = false,
  size          = "sm",
  onChange,
  id:           externalId,
  className,
}: CheckboxProps) {
  const autoId   = useId();
  const id       = externalId ?? autoId;
  const inputRef = useRef<HTMLInputElement>(null);
  const isLg     = size === "lg";
  const filled   = checked || indeterminate;

  // Sync indeterminate state (not a standard HTML attribute)
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      htmlFor={id}
      className={clsx(
        "group inline-flex items-start gap-3 select-none",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <input
        ref={inputRef}
        type="checkbox"
        id={id}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only"
      />

      {/* Custom visual indicator */}
      <span
        aria-hidden
        className={clsx(
          "inline-flex items-center justify-center shrink-0 rounded-[4px] border transition-colors duration-100",
          isLg ? "w-6 h-6" : "w-[18px] h-[18px] mt-0.5",
          filled
            ? "bg-[#0b49ea] border-[#0b49ea]"
            : clsx(
                "bg-white border-[#bfc4c8]",
                !disabled && "group-hover:border-[#0b49ea]",
              ),
          disabled && "opacity-50",
        )}
      >
        {indeterminate
          ? <IconMinus className={clsx("text-white shrink-0", isLg ? "w-4 h-4" : "w-3 h-3")} />
          : checked
          ? <IconCheck className={clsx("text-white shrink-0", isLg ? "w-4 h-4" : "w-3 h-3")} />
          : null}
      </span>

      {/* Label text */}
      {(label || supportingText) && (
        <span className={clsx("flex flex-col", disabled && "opacity-50")}>
          {label && (
            <span className={clsx(
              "font-semibold text-[#1c1f22]",
              isLg ? "text-base leading-6" : "text-sm leading-5",
            )}>
              {label}
            </span>
          )}
          {supportingText && (
            <span className={clsx(
              "text-[#656c70] font-normal",
              isLg ? "text-base leading-6" : "text-sm leading-5",
            )}>
              {supportingText}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
