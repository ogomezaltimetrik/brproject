"use client";
import { clsx } from "clsx";
import { X } from "lucide-react";
import React, { useEffect } from "react";
import { Button } from "./Button";

interface ModalProps {
  open:        boolean;
  onClose:     () => void;
  title?:      string;
  size?:       "sm" | "md" | "lg" | "xl";
  children:    React.ReactNode;
  footer?:     React.ReactNode;
}

const sizes = {
  sm:  "max-w-sm",
  md:  "max-w-md",
  lg:  "max-w-lg",
  xl:  "max-w-2xl",
};

export function Modal({ open, onClose, title, size = "md", children, footer }: ModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={clsx("relative bg-white rounded-xl shadow-2xl w-full flex flex-col max-h-[90vh]", sizes[size])}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E6E6]">
            <h2 className="text-base font-semibold text-[#1A1A1A]">{title}</h2>
            <button onClick={onClose} className="text-[#808080] hover:text-[#1A1A1A] transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>
        {footer && (
          <div className="px-6 py-4 border-t border-[#E6E6E6] flex items-center justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export { Button };
