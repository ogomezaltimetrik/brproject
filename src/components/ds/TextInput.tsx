"use client";
import { clsx } from "clsx";
import React, { useId, useState } from "react";
import { IconLock, IconInfo } from "@/components/ds/icons";
import { FeedbackText } from "@/components/ds/FeedbackText";

export type TextInputStyle = "primary" | "secondary" | "tertiary";
export type TextInputSize  = "default" | "sm";

export interface TextInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?:         string;
  required?:      boolean;
  infoTooltip?:   string;
  hint?:          string;
  error?:         string;
  locked?:        boolean;
  iconLeft?:      React.ReactNode;
  iconRight?:     React.ReactNode;
  inputStyle?:    TextInputStyle;
  size?:          TextInputSize;
  verticalLabel?: boolean;
  showCounter?:   boolean;
  id?:            string;
  className?:     string;
}

/* ── Inline info tooltip ──────────────────────────────── */
function InfoBubble({ tip, position = "right" }: { tip: string; position?: "right" | "top" }) {
  const [open, setOpen] = useState(false);

  const tipPos = position === "top"
    ? "bottom-full left-1/2 -translate-x-1/2 mb-1.5"
    : "left-full top-1/2 -translate-y-1/2 ml-1.5";

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <IconInfo className="w-4 h-4 text-[#656c70] cursor-help" />
      {open && (
        <span
          className={clsx(
            "absolute z-50 whitespace-nowrap bg-[#25292d] text-white text-xs font-normal",
            "px-3 py-2 rounded-[8px] shadow-[0px_2px_8px_rgba(0,0,0,0.15)] pointer-events-none",
            tipPos,
          )}
        >
          {tip}
        </span>
      )}
    </span>
  );
}

/* ── TextInput ────────────────────────────────────────── */
export function TextInput({
  label,
  required,
  infoTooltip,
  hint,
  error,
  locked,
  iconLeft,
  iconRight,
  inputStyle    = "primary",
  size          = "default",
  verticalLabel = true,
  showCounter,
  id:           externalId,
  className,
  maxLength,
  value,
  defaultValue,
  ...props
}: TextInputProps) {
  const autoId = useId();
  const id     = externalId ?? autoId;
  const isSm   = size === "sm";

  // Track value length for character counter
  const [localValue, setLocalValue] = useState(defaultValue ?? "");
  const controlled  = value !== undefined;
  const displayVal  = controlled ? String(value ?? "") : String(localValue);

  const hasError    = !!error && !locked;
  const isLocked    = !!locked;

  /* ── base styles ────── */
  const inputBase = clsx(
    "w-full outline-none transition-colors duration-150",
    "placeholder:text-[#bfc4c8] text-[#1c1f22]",
    isSm ? "h-8 text-xs px-3 rounded-[6px]" : "h-10 text-sm px-3 rounded-[8px]",
    // icon padding
    iconLeft  && (isSm ? "pl-8" : "pl-10"),
    (iconRight || isLocked) && (isSm ? "pr-8" : "pr-10"),
  );

  const stateStyles = isLocked
    ? "bg-[#f2f4f5] border border-[#e1e4e6] text-[#656c70] cursor-not-allowed"
    : hasError
    ? "bg-white border border-[#cc2330] hover:border-[#cc2330] focus:ring-2 focus:ring-[#cc2330]/15 focus:border-[#cc2330]"
    : {
        primary:   "bg-white border border-[#bfc4c8] hover:border-[#656c70] focus:border-[#0b49ea] focus:ring-2 focus:ring-[#0b49ea]/15",
        secondary: "bg-[#f2f4f5] border border-[#e1e4e6] hover:border-[#bfc4c8] focus:border-[#0b49ea] focus:ring-2 focus:ring-[#0b49ea]/15",
        tertiary:  "bg-transparent border border-transparent hover:bg-[#f2f4f5] focus:bg-white focus:border-[#0b49ea] focus:ring-2 focus:ring-[#0b49ea]/15",
      }[inputStyle];

  const iconSize = isSm ? "w-3.5 h-3.5" : "w-4 h-4";

  const labelEl = label && (
    <div className={clsx("inline-flex items-center gap-1", isSm ? "mb-1" : "mb-1.5")}>
      <label
        htmlFor={id}
        className={clsx(
          "font-semibold text-[#1c1f22]",
          isSm ? "text-xs leading-4" : "text-sm leading-5",
        )}
      >
        {label}
      </label>
      {required && (
        <span className="text-[#cc2330] text-sm leading-none" aria-label="required">*</span>
      )}
      {infoTooltip && <InfoBubble tip={infoTooltip} />}
    </div>
  );

  const inputEl = (
    <div className="relative">
      {iconLeft && (
        <span className={clsx(
          "absolute left-3 top-1/2 -translate-y-1/2 flex items-center",
          "text-[#656c70] pointer-events-none",
          iconSize,
        )}>
          {iconLeft}
        </span>
      )}

      <input
        id={id}
        readOnly={isLocked}
        className={clsx(inputBase, stateStyles, className)}
        value={controlled ? value : localValue}
        onChange={(e) => {
          if (!controlled) setLocalValue(e.target.value);
          props.onChange?.(e);
        }}
        maxLength={maxLength}
        {...props}
      />

      {isLocked && (
        <span className={clsx("absolute right-3 top-1/2 -translate-y-1/2 flex items-center text-[#656c70] pointer-events-none", iconSize)}>
          <IconLock className="w-full h-full" />
        </span>
      )}
      {!isLocked && iconRight && (
        <span className={clsx("absolute right-3 top-1/2 -translate-y-1/2 flex items-center text-[#656c70] pointer-events-none", iconSize)}>
          {iconRight}
        </span>
      )}
    </div>
  );

  const feedbackEl = (error || hint || (showCounter && maxLength)) ? (
    <div className={clsx("flex items-center justify-between gap-2", isSm ? "mt-1" : "mt-1.5")}>
      <span>
        {error ? (
          <FeedbackText type="error"   text={error} size={isSm ? "sm" : "default"} />
        ) : hint ? (
          <FeedbackText type="default" text={hint}  size={isSm ? "sm" : "default"} />
        ) : null}
      </span>
      {showCounter && maxLength && (
        <span className={clsx("text-[#656c70] shrink-0", isSm ? "text-xs" : "text-sm")}>
          {displayVal.length}/{maxLength}
        </span>
      )}
    </div>
  ) : null;

  if (!verticalLabel && label) {
    // Horizontal layout: label left, input right
    return (
      <div className={clsx("flex items-start gap-3")}>
        <div className={clsx("shrink-0 flex items-center", isSm ? "h-8" : "h-10")}>
          {labelEl}
        </div>
        <div className="flex-1">
          {inputEl}
          {feedbackEl}
        </div>
      </div>
    );
  }

  return (
    <div>
      {labelEl}
      {inputEl}
      {feedbackEl}
    </div>
  );
}
