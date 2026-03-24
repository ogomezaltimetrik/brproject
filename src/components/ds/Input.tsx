"use client";
import { clsx } from "clsx";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?:       string;
  hint?:        string;
  error?:       string;
  iconLeft?:    React.ReactNode;
  iconRight?:   React.ReactNode;
  inputSize?:   "sm" | "md" | "lg";
}

export function Input({
  label,
  hint,
  error,
  iconLeft,
  iconRight,
  inputSize = "md",
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  const sizeClasses = {
    sm: "h-8 text-sm px-3",
    md: "h-9 text-sm px-3.5",
    lg: "h-11 text-base px-4",
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[#333333]">
          {label}
        </label>
      )}
      <div className="relative">
        {iconLeft && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#808080] w-4 h-4 flex items-center">
            {iconLeft}
          </span>
        )}
        <input
          id={inputId}
          className={clsx(
            "w-full rounded-md border bg-white transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-[#003057]/20 focus:border-[#003057]",
            "placeholder:text-[#999999]",
            "disabled:bg-[#F5F5F5] disabled:cursor-not-allowed disabled:text-[#999999]",
            error
              ? "border-[#D0021B] focus:ring-[#D0021B]/20 focus:border-[#D0021B]"
              : "border-[#CCCCCC] hover:border-[#999999]",
            sizeClasses[inputSize],
            iconLeft  && "pl-10",
            iconRight && "pr-10",
            className
          )}
          {...props}
        />
        {iconRight && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#808080] w-4 h-4 flex items-center">
            {iconRight}
          </span>
        )}
      </div>
      {error ? (
        <p className="text-xs text-[#D0021B]">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[#808080]">{hint}</p>
      ) : null}
    </div>
  );
}

// Select
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?:     string;
  hint?:      string;
  error?:     string;
  options:    { value: string; label: string }[];
  inputSize?: "sm" | "md" | "lg";
}

export function Select({ label, hint, error, options, inputSize = "md", className, id, ...props }: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");
  const sizeClasses = { sm: "h-8 text-sm", md: "h-9 text-sm", lg: "h-11 text-base" };

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-[#333333]">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={clsx(
          "w-full rounded-md border bg-white px-3.5 pr-8 transition-colors duration-150",
          "focus:outline-none focus:ring-2 focus:ring-[#003057]/20 focus:border-[#003057]",
          "disabled:bg-[#F5F5F5] disabled:cursor-not-allowed",
          error ? "border-[#D0021B]" : "border-[#CCCCCC] hover:border-[#999999]",
          sizeClasses[inputSize],
          className
        )}
        {...props}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error ? <p className="text-xs text-[#D0021B]">{error}</p>
              : hint ? <p className="text-xs text-[#808080]">{hint}</p> : null}
    </div>
  );
}

// Textarea
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?:  string;
  error?: string;
}

export function Textarea({ label, hint, error, className, id, ...props }: TextareaProps) {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={textareaId} className="text-sm font-medium text-[#333333]">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={clsx(
          "w-full rounded-md border bg-white px-3.5 py-2.5 text-sm transition-colors duration-150",
          "focus:outline-none focus:ring-2 focus:ring-[#003057]/20 focus:border-[#003057]",
          "placeholder:text-[#999999] resize-none",
          "disabled:bg-[#F5F5F5] disabled:cursor-not-allowed",
          error ? "border-[#D0021B]" : "border-[#CCCCCC] hover:border-[#999999]",
          className
        )}
        {...props}
      />
      {error ? <p className="text-xs text-[#D0021B]">{error}</p>
              : hint ? <p className="text-xs text-[#808080]">{hint}</p> : null}
    </div>
  );
}

// Checkbox
interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}
export function Checkbox({ label, className, id, ...props }: CheckboxProps) {
  const cbId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <label htmlFor={cbId} className="inline-flex items-center gap-2 cursor-pointer select-none">
      <input
        type="checkbox"
        id={cbId}
        className={clsx(
          "w-4 h-4 rounded border-[#CCCCCC] text-[#003057]",
          "focus:ring-2 focus:ring-[#003057]/20 focus:ring-offset-0",
          className
        )}
        {...props}
      />
      {label && <span className="text-sm text-[#333333]">{label}</span>}
    </label>
  );
}

// Toggle
interface ToggleProps {
  checked:   boolean;
  onChange:  (v: boolean) => void;
  label?:    string;
  disabled?: boolean;
}
export function Toggle({ checked, onChange, label, disabled }: ToggleProps) {
  return (
    <label className="inline-flex items-center gap-3 cursor-pointer select-none">
      <button
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={clsx(
          "relative w-10 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003057]/40",
          checked ? "bg-[#003057]" : "bg-[#CCCCCC]",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <span
          className={clsx(
            "absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200",
            checked ? "translate-x-5" : "translate-x-1"
          )}
        />
      </button>
      {label && <span className="text-sm text-[#333333]">{label}</span>}
    </label>
  );
}
