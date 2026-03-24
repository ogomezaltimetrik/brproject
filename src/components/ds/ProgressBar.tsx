import { clsx } from "clsx";

type ProgressVariant = "navy" | "orange" | "teal" | "success" | "warning" | "error";

interface ProgressBarProps {
  value:      number; // 0–100
  variant?:   ProgressVariant;
  size?:      "sm" | "md" | "lg";
  label?:     string;
  showValue?: boolean;
  className?: string;
}

const trackH = { sm: "h-1", md: "h-2", lg: "h-3" };

const fills: Record<ProgressVariant, string> = {
  navy:    "bg-[#003057]",
  orange:  "bg-[#E8612C]",
  teal:    "bg-[#00A3A1]",
  success: "bg-[#1E8B3D]",
  warning: "bg-[#F5A623]",
  error:   "bg-[#D0021B]",
};

export function ProgressBar({ value, variant = "navy", size = "md", label, showValue = false, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={clsx("w-full", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-sm text-[#333333]">{label}</span>}
          {showValue && <span className="text-sm font-medium text-[#333333]">{clamped}%</span>}
        </div>
      )}
      <div className={clsx("w-full bg-[#E6E6E6] rounded-full overflow-hidden", trackH[size])}>
        <div
          className={clsx("h-full rounded-full transition-all duration-500", fills[variant])}
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}
