import { clsx } from "clsx";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import React from "react";
import { SparkLine } from "./SparkLine";

interface StatCardProps {
  label:       string;
  value:       string;
  delta?:      string;
  deltaType?:  "up" | "down" | "neutral";
  icon?:       React.ReactNode;
  iconColor?:  "navy" | "orange" | "teal" | "gold" | "success" | "error";
  sparkData?:  number[];
  className?:  string;
  sublabel?:   string;
}

const iconBg: Record<string, string> = {
  navy:    "bg-[#E5EFF5] text-[#003057]",
  orange:  "bg-[#FAE0D5] text-[#E8612C]",
  teal:    "bg-[#CCEDEE] text-[#00A3A1]",
  gold:    "bg-[#FDEEDD] text-[#F5A623]",
  success: "bg-[#E8F5ED] text-[#1E8B3D]",
  error:   "bg-[#FCEBED] text-[#D0021B]",
};

const sparkColor: Record<string, string> = {
  navy:    "#003057",
  orange:  "#E8612C",
  teal:    "#00A3A1",
  gold:    "#F5A623",
  success: "#1E8B3D",
  error:   "#D0021B",
};

export function StatCard({
  label, value, delta, deltaType = "neutral",
  icon, iconColor = "navy", sparkData, className, sublabel,
}: StatCardProps) {
  const DeltaIcon = deltaType === "up" ? TrendingUp : deltaType === "down" ? TrendingDown : Minus;
  const deltaColor = deltaType === "up" ? "text-[#1E8B3D]" : deltaType === "down" ? "text-[#D0021B]" : "text-[#808080]";

  return (
    <div className={clsx("bg-white rounded-xl border border-[#E6E6E6] shadow-sm p-5 flex flex-col gap-3", className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium text-[#808080] uppercase tracking-wide">{label}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#1A1A1A] leading-none">{value}</p>
          {sublabel && <p className="mt-1 text-xs text-[#B3B3B3]">{sublabel}</p>}
        </div>
        {icon && (
          <div className={clsx("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", iconBg[iconColor])}>
            {icon}
          </div>
        )}
      </div>
      <div className="flex items-end justify-between">
        {delta ? (
          <span className={clsx("inline-flex items-center gap-1 text-xs font-medium", deltaColor)}>
            <DeltaIcon className="w-3.5 h-3.5" />
            {delta}
          </span>
        ) : <span />}
        {sparkData && (
          <SparkLine
            data={sparkData}
            width={80}
            height={32}
            color={sparkColor[iconColor]}
            fill
          />
        )}
      </div>
    </div>
  );
}
