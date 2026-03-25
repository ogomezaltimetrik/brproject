"use client";
import { clsx } from "clsx";
import React from "react";

type Size = "S" | "M" | "L";

export interface ButtonGroupOption<T extends string | number = string> {
  value: T;
  label?: string;
  icon?: React.ReactNode;
}

interface ButtonGroupProps<T extends string | number = string> {
  options: ButtonGroupOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: Size;
  className?: string;
}

const sizeConfig: Record<Size, {
  gap: string;
  itemText: string;
  itemIcon: string;
  text: string;
}> = {
  S: {
    gap:      "gap-1",
    itemText: "h-7 px-2",
    itemIcon: "h-7 w-7",
    text:     "text-xs leading-4",
  },
  M: {
    gap:      "gap-2",
    itemText: "h-8 px-2",
    itemIcon: "h-8 w-8",
    text:     "text-sm leading-5",
  },
  L: {
    gap:      "gap-2",
    itemText: "h-10 px-3",
    itemIcon: "h-10 w-10",
    text:     "text-base leading-6",
  },
};

export function ButtonGroup<T extends string | number = string>({
  options,
  value,
  onChange,
  size = "M",
  className,
}: ButtonGroupProps<T>) {
  const s = sizeConfig[size];

  return (
    <div
      className={clsx(
        "inline-flex items-center bg-[#e9ecee] rounded-[8px] p-1",
        s.gap,
        className,
      )}
    >
      {options.map((opt) => {
        const isActive   = opt.value === value;
        const isIconOnly = !opt.label && !!opt.icon;

        return (
          <button
            key={String(opt.value)}
            onClick={() => onChange(opt.value)}
            className={clsx(
              "flex items-center justify-center gap-1 rounded-[4px] transition-colors duration-100 select-none focus:outline-none",
              isIconOnly ? s.itemIcon : s.itemText,
              isActive ? "bg-white shadow-sm" : "bg-transparent",
            )}
          >
            {opt.icon && (
              <span className={clsx(
                "flex items-center justify-center shrink-0",
                isIconOnly ? "w-5 h-5" : "w-4 h-4",
                isActive ? "text-[#0b49ea]" : "text-[#1c1f22]",
              )}>
                {opt.icon}
              </span>
            )}
            {opt.label && (
              <span className={clsx(
                "font-semibold whitespace-nowrap",
                s.text,
                isActive ? "text-[#0b49ea]" : "text-[#1c1f22]",
              )}>
                {opt.label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
