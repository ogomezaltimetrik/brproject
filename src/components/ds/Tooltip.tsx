"use client";
import { clsx } from "clsx";
import React, { useState } from "react";

interface TooltipProps {
  content:    string;
  children:   React.ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
}

const placements = {
  top:    "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left:   "right-full top-1/2 -translate-y-1/2 mr-2",
  right:  "left-full top-1/2 -translate-y-1/2 ml-2",
};

export function Tooltip({ content, children, placement = "top" }: TooltipProps) {
  const [show, setShow] = useState(false);
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <span
          className={clsx(
            "absolute z-50 px-2.5 py-1.5 bg-[#1A1A1A] text-white text-xs rounded-md whitespace-nowrap pointer-events-none shadow-lg",
            placements[placement]
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
