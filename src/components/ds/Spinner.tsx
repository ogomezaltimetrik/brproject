import { clsx } from "clsx";

type SpinnerSize = "xs" | "sm" | "md" | "lg" | "xl";
type SpinnerColor = "navy" | "orange" | "teal" | "white" | "gray";

interface SpinnerProps {
  size?:  SpinnerSize;
  color?: SpinnerColor;
  className?: string;
}

const sizes: Record<SpinnerSize, string> = {
  xs: "w-3 h-3 border",
  sm: "w-4 h-4 border-2",
  md: "w-6 h-6 border-2",
  lg: "w-8 h-8 border-[3px]",
  xl: "w-12 h-12 border-4",
};

const colors: Record<SpinnerColor, string> = {
  navy:   "border-[#003057]/20 border-t-[#003057]",
  orange: "border-[#E8612C]/20 border-t-[#E8612C]",
  teal:   "border-[#00A3A1]/20 border-t-[#00A3A1]",
  white:  "border-white/20 border-t-white",
  gray:   "border-[#CCCCCC] border-t-[#808080]",
};

export function Spinner({ size = "md", color = "navy", className }: SpinnerProps) {
  return (
    <div
      role="status"
      className={clsx("rounded-full animate-spin", sizes[size], colors[color], className)}
      aria-label="Loading"
    />
  );
}
