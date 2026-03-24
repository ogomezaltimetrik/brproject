"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, ChevronDown, ChevronUp, RefreshCw, Menu,
  Bookmark, Edit3, ArrowLeftRight, Plus,
} from "lucide-react";

/* ─── Nav menu items ─────────────────────────────────────── */
const NAV_ITEMS = [
  { label: "Dashboard", dropdown: false },
  { label: "Practice Management", dropdown: true },
  { label: "Client", dropdown: true },
  { label: "CRM", dropdown: true },
  { label: "Planning", dropdown: false },
  { label: "Order Management", dropdown: true },
  { label: "Move Money", dropdown: true },
  { label: "Account Servicing", dropdown: true },
  { label: "Market Data", dropdown: true },
  { label: "Product", dropdown: true },
  { label: "Branch Management", dropdown: true },
  { label: "Compliance", dropdown: true },
  { label: "Admin Console", dropdown: true },
];

/* ─── Summary KPIs ───────────────────────────────────────── */
const SUMMARY = [
  { label: "Total Value",           value: "$10,000,000.00", color: "" },
  { label: "Money Funds Bank Sweep", value: "$250,000.00",    color: "" },
  { label: "Debit/Credit Balance",  value: "$50,000.00",     color: "" },
  { label: "Cash Available",        value: "$300,000.00",    color: "" },
  { label: "Unrealized Gain/Loss",  value: "-$125,000.00 (1.25%)", color: "text-red-600" },
  { label: "Today's Change",        value: "+$150,000.00 (1.50%)", color: "text-green-600" },
];

/* ─── Holdings data ──────────────────────────────────────── */
interface HoldingRow {
  description: string;
  symbol:      string;
  currency:    string;
  qty:         string;
  value:       string;
  price:       string;
  priceDate?:  string;
  totalCost:   string;
  unrealGL:    string;
  unrealPct:   string;
  isNegQty?:   boolean;
  isNegValue?: boolean;
  isNegCost?:  boolean;
  isNegGL?:    boolean;
}

interface Section {
  name:    string;
  rows:    HoldingRow[];
  summary: {
    value?: string; totalCost?: string; unrealGL?: string; unrealPct?: string;
  };
}

const HOLDINGS: Section[] = [
  {
    name: "Cash (6.39%)",
    rows: [],
    summary: { totalCost: "0.00", unrealGL: "0.00", unrealPct: "0.00" },
  },
  {
    name: "Equity (20.64%)",
    rows: [
      { description: "ADVANCED MICRO DEVICES CORP",                          symbol: "FTR",  currency: "CAD", qty: "5000",  value: "17,450.00",  price: "560.00",   priceDate: "2023/11/29 10:30 AM ET", totalCost: "17,977.21",  unrealGL: "189,123.24",  unrealPct: "45%" },
      { description: "PUT TESLA MTRS INC COM DUE 02/17/17 150.00 453D04",   symbol: "TSLA", currency: "CAD", qty: "-5",    value: "-142.00",    price: "445.00",   priceDate: "2023/11/29 10:30 AM ET", totalCost: "-509.74",    unrealGL: "-14,411.53",  unrealPct: "125%", isNegQty: true, isNegValue: true, isNegCost: true, isNegGL: true },
      { description: "PUT BP PLC SPON ADRDUE 02/17/17 28.00 0537C2",        symbol: "SP",   currency: "CAD", qty: "-15",   value: "-45.00",     price: "345.00",   priceDate: "2023/11/29 10:30 AM ET", totalCost: "-189.00",    unrealGL: "367.00",      unrealPct: "115%", isNegQty: true, isNegValue: true, isNegCost: true },
      { description: "AT&T INCWMR: MOST PREFERRED INV: NEUTRAL",            symbol: "T",    currency: "CAD", qty: "1550",  value: "63,162.50",  price: "563.00",   priceDate: "2023/11/29 10:30 AM ET", totalCost: "60,074.88",  unrealGL: "144.57",      unrealPct: "10%" },
      { description: "BANK OF AMERICA CORPINV: NATURAL",                     symbol: "BAC",  currency: "CAD", qty: "2200",  value: "53,245.00",  price: "3453.00",  priceDate: "2023/11/29 10:30 AM ET", totalCost: "30,901.73",  unrealGL: "3,087.05",    unrealPct: "5%" },
      { description: "CITIGROUP INCWMR: BELLWETHER INV: SELL",               symbol: "C",    currency: "CAD", qty: "680",   value: "40,019.55",  price: "435.00",   priceDate: "2023/11/29 10:30 AM ET", totalCost: "31,383.33",  unrealGL: "22,642.00",   unrealPct: "15%" },
      { description: "TESLA MTRS INC COM WMR: BELLWETHER INV: SELL 43D00",   symbol: "TSLA", currency: "CAD", qty: "50",    value: "10,000.00",  price: "123.00",   priceDate: "2023/11/29 10:30 AM ET", totalCost: "8,000.00",   unrealGL: "9,525.47",    unrealPct: "15%" },
      { description: "JOHNSON & JOHNSONWMR: BELLWETHER INV: BUY",            symbol: "JNJ",  currency: "CAD", qty: "300",   value: "34,245.00",  price: "124.00",   priceDate: "2023/11/29 10:30 AM ET", totalCost: "17,977.21",  unrealGL: "2,000.00",    unrealPct: "15%" },
      { description: "MERCK & CO INC NEW WMR: MOST PREFERRED INV: BUY",      symbol: "MRK",  currency: "CAD", qty: "500",   value: "31,324.00",  price: "123.00",   priceDate: "2023/11/29 10:30 AM ET", totalCost: "17,450.00",  unrealGL: "13,456.22",   unrealPct: "15%" },
    ],
    summary: { totalCost: "240,306.80", unrealGL: "189,061.24", unrealPct: "51,245.56%" },
  },
  {
    name: "Fixed Income (72.97%)",
    rows: [],
    summary: { value: "2,540,526.50", totalCost: "2,435,839.59", unrealGL: "104,686.71", unrealPct: "0.00%" },
  },
];

const COLUMNS = [
  { key: "description", label: "Description",      width: "w-[26%]", align: "text-left"  },
  { key: "symbol",      label: "Symbols/CUSIP",     width: "w-[8%]",  align: "text-left"  },
  { key: "currency",    label: "Currency",           width: "w-[7%]",  align: "text-left"  },
  { key: "qty",         label: "QTY",                width: "w-[6%]",  align: "text-right" },
  { key: "value",       label: "Value",              width: "w-[9%]",  align: "text-right" },
  { key: "price",       label: "Price",              width: "w-[9%]",  align: "text-right" },
  { key: "totalCost",   label: "Total Cost",         width: "w-[10%]", align: "text-right" },
  { key: "unrealGL",    label: "Unrealized G/L ($)",  width: "w-[12%]", align: "text-right" },
  { key: "unrealPct",   label: "Unrealized G/L (%)",  width: "w-[11%]", align: "text-right" },
];

/* ═══════════════════════════════════════════════════════════
   DASHBOARD PAGE — Holdings
════════════════════════════════════════════════════════════ */
export default function DashboardPage() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    "Cash (6.39%)": false,
    "Equity (20.64%)": true,
    "Fixed Income (72.97%)": false,
  });

  const toggle = (name: string) =>
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));

  return (
    <div className="min-h-screen bg-white flex flex-col text-[#333]" style={{ fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif" }}>

      {/* ═══ Top Header Bar ═══ */}
      <header className="h-14 bg-[#1a1a2e] flex items-center justify-between px-6">
        {/* Left — Logo */}
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="4" fill="#E8612C" />
            <path d="M7 8h6v4H7V8zm0 6h6v6H7v-6zm8-6h6v10h-6V8zm0 12h6v2h-6v-2z" fill="white" />
          </svg>
          <span className="text-white text-sm font-semibold tracking-wide">Broadridge</span>
        </div>

        {/* Center — Search */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white rounded h-8 w-72">
            <div className="flex items-center gap-2 px-3 flex-1">
              <Search className="w-3.5 h-3.5 text-[#999]" />
              <input
                className="bg-transparent text-sm text-[#333] placeholder:text-[#aaa] outline-none w-full"
                placeholder="Search accounts, content..."
              />
            </div>
            <button className="h-8 px-4 bg-[#0066cc] text-white text-xs font-semibold rounded-r hover:bg-[#0055aa] transition-colors">
              Search
            </button>
          </div>
        </div>

        {/* Right — Language + User */}
        <div className="flex items-center gap-3 text-sm text-white">
          <span className="text-[#8899bb] hover:text-white cursor-pointer transition-colors">Français</span>
          <span className="text-[#8899bb]">|</span>
          <span className="text-[#8899bb] hover:text-white cursor-pointer transition-colors">English</span>
          <div className="flex items-center gap-2 ml-2 cursor-pointer">
            <div className="w-7 h-7 rounded-full bg-[#4a90d9] flex items-center justify-center text-white text-xs font-semibold">LJ</div>
            <span className="font-medium">Leslie Jones</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#8899bb]" />
          </div>
        </div>
      </header>

      {/* ═══ Secondary Navigation Bar ═══ */}
      <nav className="h-10 bg-[#f4f5f7] border-b border-[#ddd] flex items-center px-6 gap-0 overflow-x-auto">
        <button className="flex items-center gap-2 px-3 h-10 text-[#555] hover:text-[#0066cc] transition-colors border-r border-[#e0e0e0]">
          <Menu className="w-4 h-4" />
          <span className="text-sm font-medium">Wealth</span>
        </button>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-1 px-3 h-10 text-sm whitespace-nowrap transition-colors ${
              item.label === "Dashboard"
                ? "text-[#0066cc] font-semibold border-b-2 border-[#0066cc]"
                : "text-[#555] hover:text-[#0066cc] font-medium"
            }`}
          >
            {item.label}
            {item.dropdown && <ChevronDown className="w-3 h-3 text-[#999]" />}
          </button>
        ))}
      </nav>

      {/* ═══ Page Body ═══ */}
      <div className="flex flex-1">
        <div className="flex-1 px-8 py-5">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-3">
            <a href="#" className="text-[#0066cc] hover:underline">Breadcrumb</a>
            <span className="text-[#999]">&gt;</span>
            <span className="text-[#555]">Breadcrumb</span>
          </div>

          {/* Page Title */}
          <div className="flex items-center gap-4 mb-5">
            <h1 className="text-2xl font-bold text-[#1a1a1a]">Holdings</h1>
            <span className="text-sm text-[#888]">Last Update: 3/12/2019 3:18pm ET</span>
            <button className="flex items-center gap-1.5 text-[#0066cc] text-sm font-medium hover:underline">
              Refresh
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            {/* Year selector */}
            <div className="ml-auto">
              <select className="border border-[#ccc] rounded px-3 py-1.5 text-sm text-[#333] bg-white">
                <option>2024</option>
                <option>2023</option>
                <option>2022</option>
              </select>
            </div>
          </div>

          {/* ═══ Summary KPI Bar ═══ */}
          <div className="border border-[#e0e0e0] rounded-sm bg-[#fafbfc] px-6 py-4 mb-6">
            <div className="flex items-start gap-8 flex-wrap">
              {SUMMARY.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-xs text-[#888] mb-1">{s.label}</span>
                  <span className={`text-sm font-semibold ${s.color || "text-[#1a1a1a]"}`}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ═══ Holdings Table ═══ */}
          <div className="border border-[#e0e0e0] rounded-sm overflow-hidden">
            {/* Table header */}
            <div className="bg-[#f4f5f7] border-b border-[#ddd] flex items-center px-2 h-10">
              <div className="w-10 shrink-0" />
              {COLUMNS.map((col) => (
                <div key={col.key} className={`${col.width} ${col.align} px-2 flex items-center gap-1 ${col.align === "text-right" ? "justify-end" : ""}`}>
                  <span className="text-xs font-semibold text-[#555] uppercase tracking-wide">{col.label}</span>
                  <ChevronDown className="w-3 h-3 text-[#bbb]" />
                </div>
              ))}
            </div>

            {/* Table sections */}
            {HOLDINGS.map((section) => (
              <div key={section.name}>
                {/* Section header */}
                <button
                  onClick={() => toggle(section.name)}
                  className="w-full flex items-center px-2 h-10 bg-[#f9fafb] border-b border-[#eee] hover:bg-[#f0f1f3] transition-colors"
                >
                  <div className="w-10 shrink-0 flex items-center justify-center">
                    {expanded[section.name] ? (
                      <ChevronUp className="w-4 h-4 text-[#666]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#666]" />
                    )}
                  </div>
                  <div className="w-[26%] text-left px-2">
                    <span className="text-sm font-semibold text-[#1a1a1a]">{section.name}</span>
                  </div>
                  <div className="w-[8%] px-2"><span className="text-sm text-[#999]">-</span></div>
                  <div className="w-[7%] px-2"><span className="text-sm text-[#999]">-</span></div>
                  <div className="w-[6%] px-2 text-right"><span className="text-sm text-[#999]">-</span></div>
                  <div className="w-[9%] px-2 text-right">
                    <span className="text-sm text-[#1a1a1a]">{section.summary.value || "-"}</span>
                  </div>
                  <div className="w-[9%] px-2 text-right"><span className="text-sm text-[#999]">-</span></div>
                  <div className="w-[10%] px-2 text-right">
                    <span className="text-sm text-[#1a1a1a] font-medium">{section.summary.totalCost}</span>
                  </div>
                  <div className="w-[12%] px-2 text-right">
                    <span className="text-sm text-[#1a1a1a]">{section.summary.unrealGL}</span>
                  </div>
                  <div className="w-[11%] px-2 text-right">
                    <span className="text-sm text-[#1a1a1a]">{section.summary.unrealPct}</span>
                  </div>
                </button>

                {/* Section rows */}
                {expanded[section.name] && section.rows.map((row, i) => (
                  <div
                    key={i}
                    className="flex items-start px-2 min-h-[44px] py-2.5 border-b border-[#f0f0f0] hover:bg-[#f8f9fb] transition-colors"
                  >
                    <div className="w-10 shrink-0" />
                    <div className="w-[26%] px-2 text-left">
                      <span className="text-sm text-[#333] leading-snug">{row.description}</span>
                    </div>
                    <div className="w-[8%] px-2 text-left">
                      <span className="text-sm text-[#333]">{row.symbol}</span>
                    </div>
                    <div className="w-[7%] px-2 text-left">
                      <span className="text-sm text-[#333]">{row.currency}</span>
                    </div>
                    <div className="w-[6%] px-2 text-right">
                      <span className={`text-sm ${row.isNegQty ? "text-red-600" : "text-[#333]"}`}>{row.qty}</span>
                    </div>
                    <div className="w-[9%] px-2 text-right">
                      <span className={`text-sm ${row.isNegValue ? "text-red-600" : "text-[#333]"}`}>{row.value}</span>
                    </div>
                    <div className="w-[9%] px-2 text-right">
                      <div>
                        <span className="text-sm text-[#333]">{row.price}</span>
                        {row.priceDate && (
                          <p className="text-xs text-[#aaa] mt-0.5">{row.priceDate}</p>
                        )}
                      </div>
                    </div>
                    <div className="w-[10%] px-2 text-right">
                      <span className={`text-sm ${row.isNegCost ? "text-red-600" : "text-[#333]"}`}>{row.totalCost}</span>
                    </div>
                    <div className="w-[12%] px-2 text-right">
                      <span className={`text-sm ${row.isNegGL ? "text-red-600" : "text-[#333]"}`}>{row.unrealGL}</span>
                    </div>
                    <div className="w-[11%] px-2 text-right">
                      <span className="text-sm text-[#333]">{row.unrealPct}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>

        {/* ═══ Right Sidebar Icons ═══ */}
        <aside className="w-12 border-l border-[#eee] flex flex-col items-center py-4 gap-4 bg-white shrink-0">
          {[
            { icon: <Bookmark className="w-4 h-4" />, label: "Bookmark" },
            { icon: <Edit3 className="w-4 h-4" />, label: "Edit" },
            { icon: <ArrowLeftRight className="w-4 h-4" />, label: "Compare" },
            { icon: <Plus className="w-4 h-4" />, label: "Add" },
          ].map((item) => (
            <button
              key={item.label}
              title={item.label}
              className="w-8 h-8 flex items-center justify-center rounded text-[#888] hover:text-[#0066cc] hover:bg-[#f0f5ff] transition-colors"
            >
              {item.icon}
            </button>
          ))}
        </aside>
      </div>

      {/* ═══ Footer ═══ */}
      <footer className="h-12 border-t border-[#eee] flex items-center justify-between px-8 bg-white">
        <div className="flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="4" fill="#E8612C" />
            <path d="M7 8h6v4H7V8zm0 6h6v6H7v-6zm8-6h6v10h-6V8zm0 12h6v2h-6v-2z" fill="white" />
          </svg>
          <span className="text-sm font-semibold text-[#555]">Broadridge</span>
        </div>
        <span className="text-xs text-[#aaa]">2022 (C) | All rights reserved.</span>
      </footer>

      {/* Link back to DS */}
      <div className="fixed bottom-4 left-4 z-50">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#003057] text-white text-xs font-medium rounded-full shadow-lg hover:bg-[#004a85] transition-colors"
        >
          ← Design System
        </Link>
      </div>
    </div>
  );
}
