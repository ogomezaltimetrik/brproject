"use client";
import { clsx } from "clsx";
import React from "react";
import { IconError, IconInfo, IconSuccess, IconWarning } from "@/components/ds/icons";

export type FeedbackType = "default" | "error" | "info" | "success" | "warning";
type FeedbackSize = "default" | "sm";

export interface FeedbackTextProps {
  text:       string;
  type?:      FeedbackType;
  size?:      FeedbackSize;
  className?: string;
}

const TYPE_CONFIG = {
  default: { color: "#656c70", Icon: null },
  error:   { color: "#cc2330", Icon: IconError   },
  info:    { color: "#0a51cc", Icon: IconInfo    },
  success: { color: "#348347", Icon: IconSuccess },
  warning: { color: "#ee7624", Icon: IconWarning },
} satisfies Record<FeedbackType, { color: string; Icon: React.ComponentType<{ className?: string }> | null }>;

export function FeedbackText({
  text,
  type      = "default",
  size      = "default",
  className,
}: FeedbackTextProps) {
  const { color, Icon } = TYPE_CONFIG[type];
  const isSm = size === "sm";

  return (
    <span
      className={clsx("inline-flex items-center gap-1", className)}
      style={{ color }}
    >
      {Icon && (
        <Icon className={clsx("shrink-0", isSm ? "w-3 h-3" : "w-[14px] h-[14px]")} />
      )}
      <span className={clsx("font-normal", isSm ? "text-xs leading-4" : "text-sm leading-5")}>
        {text}
      </span>
    </span>
  );
}
