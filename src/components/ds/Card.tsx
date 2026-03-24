import { clsx } from "clsx";
import React from "react";

interface CardProps {
  children:   React.ReactNode;
  className?: string;
  padding?:   "none" | "sm" | "md" | "lg";
  shadow?:    "none" | "sm" | "md" | "lg";
  border?:    boolean;
}

const paddings = {
  none: "",
  sm:   "p-4",
  md:   "p-6",
  lg:   "p-8",
};

const shadows = {
  none: "",
  sm:   "shadow-sm",
  md:   "shadow-md",
  lg:   "shadow-lg",
};

export function Card({ children, className, padding = "md", shadow = "sm", border = true }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-white rounded-xl",
        paddings[padding],
        shadows[shadow],
        border && "border border-[#E6E6E6]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("mb-4 pb-4 border-b border-[#E6E6E6] flex items-center justify-between", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={clsx("text-base font-semibold text-[#1A1A1A]", className)}>{children}</h3>;
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("", className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("mt-4 pt-4 border-t border-[#E6E6E6] flex items-center gap-3", className)}>
      {children}
    </div>
  );
}
