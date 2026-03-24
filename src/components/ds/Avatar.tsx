import { clsx } from "clsx";
import React from "react";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

interface AvatarProps {
  src?:       string;
  alt?:       string;
  initials?:  string;
  size?:      AvatarSize;
  color?:     "navy" | "orange" | "teal" | "gold";
  className?: string;
}

const sizes: Record<AvatarSize, string> = {
  xs: "w-6 h-6 text-xs",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-lg",
};

const colors = {
  navy:   "bg-[#003057] text-white",
  orange: "bg-[#E8612C] text-white",
  teal:   "bg-[#00A3A1] text-white",
  gold:   "bg-[#F5A623] text-white",
};

export function Avatar({ src, alt, initials, size = "md", color = "navy", className }: AvatarProps) {
  return (
    <div className={clsx("rounded-full flex items-center justify-center font-semibold overflow-hidden flex-shrink-0", sizes[size], !src && colors[color], className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt || ""} className="w-full h-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

interface AvatarGroupProps {
  avatars:    AvatarProps[];
  max?:       number;
  size?:      AvatarSize;
}

export function AvatarGroup({ avatars, max = 4, size = "sm" }: AvatarGroupProps) {
  const shown = avatars.slice(0, max);
  const rest  = avatars.length - max;
  return (
    <div className="flex -space-x-2">
      {shown.map((a, i) => (
        <div key={i} className="ring-2 ring-white rounded-full">
          <Avatar {...a} size={size} />
        </div>
      ))}
      {rest > 0 && (
        <div className={clsx("ring-2 ring-white rounded-full flex items-center justify-center font-semibold bg-[#E6E6E6] text-[#4D4D4D]", sizes[size])}>
          +{rest}
        </div>
      )}
    </div>
  );
}
