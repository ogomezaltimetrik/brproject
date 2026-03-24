import { clsx } from "clsx";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";
import React from "react";

type AlertVariant = "success" | "warning" | "error" | "info";

interface AlertProps {
  variant?:    AlertVariant;
  title?:      string;
  children:    React.ReactNode;
  dismissible?:boolean;
  onDismiss?:  () => void;
  className?:  string;
}

const config: Record<AlertVariant, { bg: string; border: string; icon: React.ReactNode; titleColor: string; textColor: string }> = {
  success: {
    bg: "bg-[#E8F5ED]", border: "border-[#1E8B3D]/30",
    icon: <CheckCircle2 className="w-5 h-5 text-[#1E8B3D] flex-shrink-0" />,
    titleColor: "text-[#1E8B3D]", textColor: "text-[#1E8B3D]/80",
  },
  warning: {
    bg: "bg-[#FEF6E7]", border: "border-[#F5A623]/30",
    icon: <AlertTriangle className="w-5 h-5 text-[#B87A00] flex-shrink-0" />,
    titleColor: "text-[#B87A00]", textColor: "text-[#B87A00]/80",
  },
  error: {
    bg: "bg-[#FCEBED]", border: "border-[#D0021B]/30",
    icon: <XCircle className="w-5 h-5 text-[#D0021B] flex-shrink-0" />,
    titleColor: "text-[#D0021B]", textColor: "text-[#D0021B]/80",
  },
  info: {
    bg: "bg-[#E5F1FC]", border: "border-[#0072CE]/30",
    icon: <Info className="w-5 h-5 text-[#0072CE] flex-shrink-0" />,
    titleColor: "text-[#0072CE]", textColor: "text-[#0072CE]/80",
  },
};

export function Alert({ variant = "info", title, children, dismissible, onDismiss, className }: AlertProps) {
  const c = config[variant];
  return (
    <div className={clsx("rounded-lg border p-4 flex gap-3", c.bg, c.border, className)}>
      {c.icon}
      <div className="flex-1 min-w-0">
        {title && <p className={clsx("text-sm font-semibold mb-1", c.titleColor)}>{title}</p>}
        <div className={clsx("text-sm", c.textColor)}>{children}</div>
      </div>
      {dismissible && (
        <button onClick={onDismiss} className="flex-shrink-0 text-current opacity-60 hover:opacity-100 transition-opacity">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
