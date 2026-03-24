import { clsx } from "clsx";
import React from "react";

export interface ActivityItem {
  id:        string;
  title:     string;
  subtitle?: string;
  time:      string;
  icon?:     React.ReactNode;
  iconColor?:"navy" | "orange" | "teal" | "success" | "error" | "warning";
  unread?:   boolean;
}

const iconBg: Record<string, string> = {
  navy:    "bg-[#E5EFF5] text-[#003057]",
  orange:  "bg-[#FAE0D5] text-[#E8612C]",
  teal:    "bg-[#CCEDEE] text-[#00A3A1]",
  success: "bg-[#E8F5ED] text-[#1E8B3D]",
  error:   "bg-[#FCEBED] text-[#D0021B]",
  warning: "bg-[#FEF6E7] text-[#B87A00]",
};

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <ul className="flex flex-col divide-y divide-[#F5F5F5]">
      {items.map((item) => (
        <li key={item.id} className={clsx("flex items-start gap-3 py-3 first:pt-0 last:pb-0", item.unread && "")}>
          {item.icon && (
            <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5", iconBg[item.iconColor || "navy"])}>
              {item.icon}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className={clsx("text-sm text-[#1A1A1A]", item.unread && "font-semibold")}>{item.title}</p>
              {item.unread && <span className="w-1.5 h-1.5 bg-[#E8612C] rounded-full shrink-0" />}
            </div>
            {item.subtitle && <p className="text-xs text-[#808080] mt-0.5 truncate">{item.subtitle}</p>}
          </div>
          <span className="text-xs text-[#B3B3B3] whitespace-nowrap shrink-0">{item.time}</span>
        </li>
      ))}
    </ul>
  );
}
