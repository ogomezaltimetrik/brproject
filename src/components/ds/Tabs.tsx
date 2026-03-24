"use client";
import { clsx } from "clsx";
import React, { useState } from "react";

interface Tab {
  id:       string;
  label:    string;
  content:  React.ReactNode;
  disabled?:boolean;
}

interface TabsProps {
  tabs:       Tab[];
  defaultTab?:string;
  variant?:   "underline" | "pill" | "enclosed";
}

export function Tabs({ tabs, defaultTab, variant = "underline" }: TabsProps) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id);

  return (
    <div>
      <div
        className={clsx(
          "flex",
          variant === "underline" && "border-b border-[#E6E6E6]",
          variant === "pill"      && "gap-1 bg-[#F5F5F5] p-1 rounded-lg w-fit",
          variant === "enclosed"  && "border border-[#E6E6E6] rounded-t-lg overflow-hidden"
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            disabled={tab.disabled}
            onClick={() => setActive(tab.id)}
            className={clsx(
              "text-sm font-medium transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed",
              variant === "underline" && [
                "px-4 py-2.5 border-b-2 -mb-px",
                active === tab.id
                  ? "border-[#003057] text-[#003057]"
                  : "border-transparent text-[#666666] hover:text-[#1A1A1A] hover:border-[#CCCCCC]",
              ],
              variant === "pill" && [
                "px-4 py-2 rounded-md",
                active === tab.id
                  ? "bg-white text-[#003057] shadow-sm"
                  : "text-[#666666] hover:text-[#1A1A1A]",
              ],
              variant === "enclosed" && [
                "px-4 py-2.5 border-r border-[#E6E6E6] last:border-r-0",
                active === tab.id
                  ? "bg-white text-[#003057] font-semibold"
                  : "bg-[#F5F5F5] text-[#666666] hover:bg-[#EBEBEB]",
              ]
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={clsx(variant === "enclosed" && "border border-t-0 border-[#E6E6E6] rounded-b-lg p-4")}>
        {tabs.find((t) => t.id === active)?.content}
      </div>
    </div>
  );
}
