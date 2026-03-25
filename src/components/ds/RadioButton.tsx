"use client";
import { clsx } from "clsx";
import React, { useId } from "react";

type Size = "sm" | "lg"; // 18px | 24px

export interface RadioButtonProps {
  label?:          string;
  supportingText?: string;
  checked?:        boolean;
  disabled?:       boolean;
  size?:           Size;
  name?:           string;
  value?:          string;
  onChange?:       (value: string) => void;
  id?:             string;
  className?:      string;
}

export function RadioButton({
  label,
  supportingText,
  checked       = false,
  disabled      = false,
  size          = "sm",
  name,
  value         = "",
  onChange,
  id:           externalId,
  className,
}: RadioButtonProps) {
  const autoId = useId();
  const id     = externalId ?? autoId;
  const isLg   = size === "lg";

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
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange?.(value)}
        className="sr-only"
      />

      {/* Custom visual indicator */}
      <span
        aria-hidden
        className={clsx(
          "inline-flex items-center justify-center shrink-0 rounded-full border-2 transition-colors duration-100",
          isLg ? "w-6 h-6" : "w-[18px] h-[18px] mt-0.5",
          checked
            ? "border-[#0b49ea]"
            : clsx(
                "border-[#bfc4c8]",
                !disabled && "group-hover:border-[#0b49ea]",
              ),
          disabled && "opacity-50",
        )}
      >
        {/* Inner filled dot — visible when selected */}
        <span
          className={clsx(
            "rounded-full bg-[#0b49ea] transition-transform duration-100",
            isLg ? "w-3 h-3" : "w-2 h-2",
            checked ? "scale-100" : "scale-0",
          )}
        />
      </span>

      {/* Label text */}
      {(label || supportingText) && (
        <span className={clsx("flex flex-col", disabled && "opacity-50")}>
          {label && (
            <span className={clsx(
              "font-semibold",
              disabled ? "text-[#3f464b]" : "text-[#1c1f22]",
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
