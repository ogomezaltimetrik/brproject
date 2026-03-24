import { ChevronRight } from "lucide-react";
import React from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1 text-sm">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#B3B3B3] flex-shrink-0" />}
            {item.href && i < items.length - 1 ? (
              <a href={item.href} className="text-[#666666] hover:text-[#003057] transition-colors">
                {item.label}
              </a>
            ) : (
              <span className={i === items.length - 1 ? "text-[#1A1A1A] font-medium" : "text-[#666666]"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
