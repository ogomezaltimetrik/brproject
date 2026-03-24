"use client";

import { useState } from "react";
import { Search, ChevronDown, Menu, Bell } from "lucide-react";

/* ─── Types ──────────────────────────────────────────────── */
export interface NavItem {
  label:     string;
  href?:     string;
  dropdown?: boolean;
  active?:   boolean;
  badge?:    number;
}

export interface HeaderProps {
  userName?:     string;
  userInitials?: string;
  userRole?:     string;
  navItems?:     NavItem[];
  appLabel?:     string;
  onSearch?:     (query: string) => void;
  notifications?:number;
}

/* ─── Default nav ────────────────────────────────────────── */
const DEFAULT_NAV: NavItem[] = [
  { label: "Dashboard",            dropdown: false, active: true },
  { label: "Practice Management",  dropdown: true },
  { label: "Client",               dropdown: true },
  { label: "CRM",                  dropdown: true },
  { label: "Planning",             dropdown: false },
  { label: "Order Management",     dropdown: true },
  { label: "Move Money",           dropdown: true },
  { label: "Account Servicing",    dropdown: true },
  { label: "Market Data",          dropdown: true },
  { label: "Product",              dropdown: true },
  { label: "Branch Management",    dropdown: true },
  { label: "Compliance",           dropdown: true },
  { label: "Admin Console",        dropdown: true },
];

/* ═══════════════════════════════════════════════════════════
   HEADER COMPONENT
════════════════════════════════════════════════════════════ */
export function Header({
  userName      = "Leslie Jones",
  userInitials  = "LJ",
  userRole,
  navItems      = DEFAULT_NAV,
  appLabel      = "Wealth",
  onSearch,
  notifications = 0,
}: HeaderProps) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    onSearch?.(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="w-full">
      {/* ── Primary bar ── */}
      <header
        className="h-14 flex items-center justify-between px-6"
        style={{ backgroundColor: "#1a1a2e" }}
      >
        {/* Left — Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
            <rect width="28" height="28" rx="4" fill="#E8612C" />
            <path d="M7 8h6v4H7V8zm0 6h6v6H7v-6zm8-6h6v10h-6V8zm0 12h6v2h-6v-2z" fill="white" />
          </svg>
          <span className="text-white text-sm font-semibold tracking-wide select-none">
            Broadridge
          </span>
        </div>

        {/* Center — Search */}
        <div className="flex items-center">
          <div className="flex items-center bg-white rounded h-8 w-72 shadow-sm">
            <div className="flex items-center gap-2 px-3 flex-1">
              <Search className="w-3.5 h-3.5 text-[#999] shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="bg-transparent text-sm text-[#333] placeholder:text-[#aaa] outline-none w-full"
                placeholder="Search accounts, content..."
              />
            </div>
            <button
              onClick={handleSearch}
              className="h-8 px-4 bg-[#0066cc] text-white text-xs font-semibold rounded-r hover:bg-[#0055aa] transition-colors shrink-0"
            >
              Search
            </button>
          </div>
        </div>

        {/* Right — Language + Notifications + User */}
        <div className="flex items-center gap-3 text-sm text-white shrink-0">
          <span className="text-[#8899bb] hover:text-white cursor-pointer transition-colors select-none">
            Français
          </span>
          <span className="text-[#556688] select-none">|</span>
          <span className="text-white font-medium cursor-pointer select-none">
            English
          </span>

          {/* Notification bell */}
          {notifications > 0 && (
            <button className="relative w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors ml-1">
              <Bell className="w-4 h-4 text-[#8899bb]" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 bg-[#E8612C] text-white text-xs font-bold rounded-full flex items-center justify-center">
                {notifications}
              </span>
            </button>
          )}

          {/* User */}
          <div className="flex items-center gap-2 ml-1 cursor-pointer group">
            <div className="w-7 h-7 rounded-full bg-[#4a90d9] flex items-center justify-center text-white text-xs font-semibold shrink-0">
              {userInitials}
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium group-hover:text-[#8eb8e5] transition-colors">
                {userName}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#8899bb]" />
            </div>
          </div>
        </div>
      </header>

      {/* ── Secondary nav bar ── */}
      <nav
        className="h-10 border-b flex items-center px-0 overflow-x-auto scrollbar-hide"
        style={{ backgroundColor: "#f4f5f7", borderColor: "#ddd" }}
      >
        {/* App menu button */}
        <button className="flex items-center gap-2 px-4 h-10 text-[#555] hover:text-[#0066cc] transition-colors border-r border-[#e0e0e0] shrink-0">
          <Menu className="w-4 h-4" />
          <span className="text-sm font-medium">{appLabel}</span>
        </button>

        {/* Nav links */}
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-1 px-3 h-10 text-sm whitespace-nowrap transition-colors shrink-0 ${
              item.active
                ? "text-[#0066cc] font-semibold border-b-2 border-[#0066cc]"
                : "text-[#555] hover:text-[#0066cc] font-medium"
            }`}
          >
            {item.label}
            {item.dropdown && <ChevronDown className="w-3 h-3 text-[#999]" />}
            {item.badge != null && item.badge > 0 && (
              <span className="ml-1 min-w-[18px] h-[18px] px-1 bg-[#E8612C] text-white text-xs font-bold rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
