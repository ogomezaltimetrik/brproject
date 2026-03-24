"use client";

import { useState } from "react";
import { Button }      from "@/components/ds/Button";
import { Badge }       from "@/components/ds/Badge";
import { Input, Select, Textarea, Checkbox, Toggle } from "@/components/ds/Input";
import { Card, CardHeader, CardTitle, CardBody, CardFooter } from "@/components/ds/Card";
import { Table }       from "@/components/ds/Table";
import { Alert }       from "@/components/ds/Alert";
import { Avatar, AvatarGroup } from "@/components/ds/Avatar";
import { Modal }       from "@/components/ds/Modal";
import { Tabs }        from "@/components/ds/Tabs";
import { Tooltip }     from "@/components/ds/Tooltip";
import { Breadcrumb }  from "@/components/ds/Breadcrumb";
import { Spinner }     from "@/components/ds/Spinner";
import { ProgressBar } from "@/components/ds/ProgressBar";
import { Header }      from "@/components/ds/Header";
import React from "react";
import {
  Search, Bell, Settings, Download, Plus, ArrowRight,
  Eye, Trash2, Edit2, BarChart2,
  TrendingUp, TrendingDown, Users, DollarSign, Activity,
  Shield, FileText, Lock, Mail,
} from "lucide-react";

/* ─── Sidebar nav items ──────────────────────────────────── */
const NAV = [
  { id: "header",      label: "Header"       },
  { id: "colors",      label: "Colors"       },
  { id: "typography",  label: "Typography"   },
  { id: "buttons",     label: "Buttons"      },
  { id: "badges",      label: "Badges"       },
  { id: "forms",       label: "Forms"        },
  { id: "cards",       label: "Cards"        },
  { id: "table",       label: "Table"        },
  { id: "alerts",      label: "Alerts"       },
  { id: "avatars",     label: "Avatars"      },
  { id: "navigation",  label: "Navigation"   },
  { id: "feedback",    label: "Feedback"     },
  { id: "data",        label: "Data Display" },
];

/* ─── Color palette ─────────────────────────────────────── */
const PALETTE = [
  {
    name: "Navy", swatches: [
      { name: "900", hex: "#001C36" }, { name: "800", hex: "#003057" },
      { name: "700", hex: "#004a85" }, { name: "600", hex: "#336080" },
      { name: "500", hex: "#6690A5" }, { name: "400", hex: "#99BFC9" },
      { name: "300", hex: "#CCDFEC" }, { name: "100", hex: "#E5EFF5" },
    ],
  },
  {
    name: "Orange", swatches: [
      { name: "800", hex: "#C44E1E" }, { name: "700", hex: "#E8612C" },
      { name: "600", hex: "#ED8156" }, { name: "500", hex: "#F1A180" },
      { name: "400", hex: "#F6C0AB" }, { name: "100", hex: "#FAE0D5" },
    ],
  },
  {
    name: "Teal", swatches: [
      { name: "700", hex: "#007A78" }, { name: "600", hex: "#00A3A1" },
      { name: "500", hex: "#33B5B3" }, { name: "400", hex: "#66C8C7" },
      { name: "300", hex: "#99DADB" }, { name: "100", hex: "#CCEDEE" },
    ],
  },
  {
    name: "Gold", swatches: [
      { name: "700", hex: "#C47E00" }, { name: "600", hex: "#F5A623" },
      { name: "500", hex: "#F7B74F" }, { name: "400", hex: "#F9C97B" },
      { name: "100", hex: "#FDEEDD" },
    ],
  },
  {
    name: "Neutral", swatches: [
      { name: "900", hex: "#1A1A1A" }, { name: "700", hex: "#4D4D4D" },
      { name: "500", hex: "#808080" }, { name: "300", hex: "#B3B3B3" },
      { name: "100", hex: "#E6E6E6" }, { name: "50",  hex: "#F5F5F5" },
    ],
  },
  {
    name: "Semantic", swatches: [
      { name: "Success",  hex: "#1E8B3D" }, { name: "Warning",  hex: "#F5A623" },
      { name: "Error",    hex: "#D0021B" }, { name: "Info",     hex: "#0072CE" },
    ],
  },
];

/* ─── Table demo data ───────────────────────────────────── */
type TradeRow = { id: string; security: string; type: string; quantity: string; price: string; status: string; date: string };
const TRADES: TradeRow[] = [
  { id: "TRD-0042", security: "AAPL",  type: "BUY",  quantity: "500",   price: "$182.45", status: "Settled",  date: "Mar 21, 2025" },
  { id: "TRD-0041", security: "MSFT",  type: "SELL", quantity: "200",   price: "$415.20", status: "Pending",  date: "Mar 21, 2025" },
  { id: "TRD-0040", security: "GOOGL", type: "BUY",  quantity: "1,000", price: "$155.89", status: "Failed",   date: "Mar 20, 2025" },
  { id: "TRD-0039", security: "AMZN",  type: "BUY",  quantity: "300",   price: "$198.50", status: "Settled",  date: "Mar 20, 2025" },
  { id: "TRD-0038", security: "NVDA",  type: "SELL", quantity: "150",   price: "$875.60", status: "Pending",  date: "Mar 19, 2025" },
];

const STATUS_MAP: Record<string, { variant: "success" | "warning" | "error" | "info" }> = {
  Settled: { variant: "success" },
  Pending: { variant: "warning" },
  Failed:  { variant: "error"   },
};

/* ─── Section wrapper ───────────────────────────────────── */
function Section({ id, title, subtitle, children }: {
  id: string; title: string; subtitle?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-16 scroll-mt-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#003057]">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-[#666666]">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
════════════════════════════════════════════════════════════ */
export default function DesignSystemPage() {
  const [modalOpen, setModalOpen]   = useState(false);
  const [toggle1, setToggle1]       = useState(false);
  const [toggle2, setToggle2]       = useState(true);
  const [activeNav, setActiveNav]   = useState("colors");

  const scrollTo = (id: string) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      {/* ── Top Bar ── */}
      <header className="sticky top-0 z-40 bg-[#003057] text-white flex items-center justify-between px-6 h-14 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#E8612C] rounded flex items-center justify-center font-bold text-sm">BR</div>
          <div>
            <span className="font-semibold text-sm tracking-wide">Broadridge</span>
            <span className="ml-2 text-[#99BFC9] text-xs">Design System</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Tooltip content="Search components">
            <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors">
              <Search className="w-4 h-4 text-[#99BFC9]" />
            </button>
          </Tooltip>
          <Tooltip content="Notifications">
            <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors relative">
              <Bell className="w-4 h-4 text-[#99BFC9]" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#E8612C] rounded-full" />
            </button>
          </Tooltip>
          <Tooltip content="Settings">
            <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white/10 transition-colors">
              <Settings className="w-4 h-4 text-[#99BFC9]" />
            </button>
          </Tooltip>
          <div className="w-px h-5 bg-white/20 mx-1" />
          <Avatar initials="JD" size="sm" color="orange" />
        </div>
      </header>

      <div className="flex flex-1">
        {/* ── Sidebar ── */}
        <aside className="w-56 shrink-0 bg-white border-r border-[#E6E6E6] sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
          <div className="p-4">
            <p className="text-xs font-semibold text-[#B3B3B3] uppercase tracking-widest mb-3">Components</p>
            <nav className="flex flex-col gap-0.5">
              {NAV.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-100 ${
                    activeNav === item.id
                      ? "bg-[#E5EFF5] text-[#003057] font-semibold"
                      : "text-[#666666] hover:bg-[#F5F5F5] hover:text-[#1A1A1A]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 px-10 py-8 overflow-auto max-w-5xl">

          {/* Hero */}
          <div className="mb-12">
            <Breadcrumb items={[{ label: "Broadridge" }, { label: "Design System" }, { label: "v1.0" }]} />
            <h1 className="mt-4 text-4xl font-bold text-[#003057] leading-tight">
              One Broadridge <span className="text-[#E8612C]">Design System</span>
            </h1>
            <p className="mt-2 text-[#666666] text-base max-w-xl">
              A unified design language for building consistent, accessible, and scalable financial applications.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Badge variant="navy"    dot>v1.0.0</Badge>
              <Badge variant="success" dot>Stable</Badge>
              <Badge variant="info">React + Tailwind</Badge>
              <a
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E8612C] text-white text-xs font-semibold rounded-full hover:bg-[#C44E1E] transition-colors"
              >
                View Dashboard 1 →
              </a>
            </div>
          </div>

          {/* ── KPI Strip ── */}
          <div className="grid grid-cols-4 gap-4 mb-12">
            {[
              { label: "Components",  value: "12+",  icon: <BarChart2   className="w-5 h-5" />, color: "navy"   },
              { label: "Tokens",      value: "80+",  icon: <Activity    className="w-5 h-5" />, color: "orange" },
              { label: "Variants",    value: "40+",  icon: <TrendingUp  className="w-5 h-5" />, color: "teal"   },
              { label: "WCAG AA",     value: "100%", icon: <Shield      className="w-5 h-5" />, color: "gold"   },
            ].map(({ label, value, icon, color }) => (
              <Card key={label} padding="sm" className="flex flex-col gap-2">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                  color === "navy"   ? "bg-[#E5EFF5] text-[#003057]"   :
                  color === "orange" ? "bg-[#FAE0D5] text-[#E8612C]"   :
                  color === "teal"   ? "bg-[#CCEDEE] text-[#00A3A1]"   :
                                       "bg-[#FDEEDD] text-[#F5A623]"
                }`}>
                  {icon}
                </div>
                <p className="text-2xl font-bold text-[#1A1A1A]">{value}</p>
                <p className="text-xs text-[#808080]">{label}</p>
              </Card>
            ))}
          </div>

          {/* ════════ HEADER ════════ */}
          <Section id="header" title="Header" subtitle="Primary navigation bar with search, user profile and secondary menu.">
            <div className="space-y-6">
              {/* Default */}
              <Card padding="none" className="overflow-hidden">
                <div className="px-5 py-3 border-b border-[#E6E6E6] bg-white">
                  <h4 className="text-sm font-semibold text-[#1A1A1A]">Default</h4>
                  <p className="text-xs text-[#808080] mt-0.5">Full header with primary bar, search, user profile, and secondary navigation.</p>
                </div>
                <Header />
              </Card>

              {/* Custom user + notifications */}
              <Card padding="none" className="overflow-hidden">
                <div className="px-5 py-3 border-b border-[#E6E6E6] bg-white">
                  <h4 className="text-sm font-semibold text-[#1A1A1A]">With Notifications</h4>
                  <p className="text-xs text-[#808080] mt-0.5">Header with notification badge and custom user.</p>
                </div>
                <Header
                  userName="John Doe"
                  userInitials="JD"
                  notifications={5}
                />
              </Card>

              {/* Custom nav items */}
              <Card padding="none" className="overflow-hidden">
                <div className="px-5 py-3 border-b border-[#E6E6E6] bg-white">
                  <h4 className="text-sm font-semibold text-[#1A1A1A]">Custom Navigation</h4>
                  <p className="text-xs text-[#808080] mt-0.5">Minimal nav set with active state and badge count.</p>
                </div>
                <Header
                  userName="Ana Martinez"
                  userInitials="AM"
                  appLabel="Trading"
                  navItems={[
                    { label: "Dashboard",  dropdown: false, active: true },
                    { label: "Portfolio",  dropdown: true },
                    { label: "Orders",     dropdown: true, badge: 3 },
                    { label: "Reports",    dropdown: true },
                    { label: "Settings",   dropdown: false },
                  ]}
                />
              </Card>

              {/* Props table */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-3">Props</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#E6E6E6]">
                        <th className="text-left py-2 px-3 text-xs font-semibold text-[#808080] uppercase">Prop</th>
                        <th className="text-left py-2 px-3 text-xs font-semibold text-[#808080] uppercase">Type</th>
                        <th className="text-left py-2 px-3 text-xs font-semibold text-[#808080] uppercase">Default</th>
                        <th className="text-left py-2 px-3 text-xs font-semibold text-[#808080] uppercase">Description</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#333]">
                      {[
                        ["userName",     "string",     '"Leslie Jones"', "Display name in the user menu"],
                        ["userInitials", "string",     '"LJ"',           "Two-letter initials for avatar"],
                        ["navItems",     "NavItem[]",  "DEFAULT_NAV",    "Secondary nav menu items"],
                        ["appLabel",     "string",     '"Wealth"',       "App label next to hamburger icon"],
                        ["notifications","number",     "0",              "Notification count badge on bell icon"],
                        ["onSearch",     "(q) => void","—",              "Callback when search is submitted"],
                      ].map(([prop, type, def, desc]) => (
                        <tr key={prop} className="border-b border-[#F5F5F5]">
                          <td className="py-2 px-3 font-mono text-xs text-[#E8612C]">{prop}</td>
                          <td className="py-2 px-3 font-mono text-xs text-[#666]">{type}</td>
                          <td className="py-2 px-3 font-mono text-xs text-[#999]">{def}</td>
                          <td className="py-2 px-3 text-xs text-[#555]">{desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </Section>

          {/* ════════ COLORS ════════ */}
          <Section id="colors" title="Colors" subtitle="Brand palette with semantic and neutral scales.">
            {PALETTE.map((group) => (
              <div key={group.name} className="mb-8">
                <h3 className="text-sm font-semibold text-[#333333] mb-3">{group.name}</h3>
                <div className="flex flex-wrap gap-3">
                  {group.swatches.map((s) => (
                    <div key={s.hex} className="flex flex-col items-center gap-1.5">
                      <div
                        className="w-14 h-14 rounded-lg shadow-sm border border-black/5 cursor-pointer hover:scale-105 transition-transform"
                        style={{ backgroundColor: s.hex }}
                        title={`${s.name}: ${s.hex}`}
                      />
                      <span className="text-xs text-[#666666] font-medium">{s.name}</span>
                      <span className="text-xs text-[#999999] font-mono">{s.hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Section>

          {/* ════════ TYPOGRAPHY ════════ */}
          <Section id="typography" title="Typography" subtitle="Inter typeface with a structured scale.">
            <Card padding="md">
              {[
                { name: "Display 2XL", size: "4.5rem",   weight: "700", sample: "Financial Data" },
                { name: "Display XL",  size: "3.75rem",  weight: "700", sample: "Financial Data" },
                { name: "Display LG",  size: "3rem",     weight: "700", sample: "Portfolio Overview" },
                { name: "Display MD",  size: "2.25rem",  weight: "700", sample: "Trade Summary" },
                { name: "Display SM",  size: "1.875rem", weight: "600", sample: "Settlement Report" },
                { name: "Display XS",  size: "1.5rem",   weight: "600", sample: "Account Details" },
                { name: "Text XL",     size: "1.25rem",  weight: "400", sample: "Review your portfolio positions and balances" },
                { name: "Text LG",     size: "1.125rem", weight: "400", sample: "Track trade settlements and confirmations" },
                { name: "Text MD",     size: "1rem",     weight: "400", sample: "All transactions are secured and encrypted" },
                { name: "Text SM",     size: "0.875rem", weight: "400", sample: "Regulatory reporting powered by Broadridge" },
                { name: "Text XS",     size: "0.75rem",  weight: "400", sample: "CUSIP: 037833100 — ISIN: US0378331005" },
              ].map(({ name, size, weight, sample }) => (
                <div key={name} className="flex items-baseline gap-6 py-3 border-b border-[#F5F5F5] last:border-0">
                  <div className="w-28 shrink-0">
                    <p className="text-xs text-[#999999]">{name}</p>
                    <p className="text-xs font-mono text-[#CCCCCC]">{size} / {weight}</p>
                  </div>
                  <p style={{ fontSize: size, fontWeight: weight, lineHeight: 1.2 }} className="text-[#1A1A1A] truncate">
                    {sample}
                  </p>
                </div>
              ))}
            </Card>
          </Section>

          {/* ════════ BUTTONS ════════ */}
          <Section id="buttons" title="Buttons" subtitle="Five variants × five sizes with loading states.">
            <div className="space-y-6">
              <Card padding="md">
                <CardHeader><CardTitle>Variants</CardTitle></CardHeader>
                <CardBody>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="link">Link</Button>
                  </div>
                </CardBody>
              </Card>

              <Card padding="md">
                <CardHeader><CardTitle>Sizes</CardTitle></CardHeader>
                <CardBody>
                  <div className="flex items-end flex-wrap gap-3">
                    <Button size="xs">XSmall</Button>
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                    <Button size="xl">XLarge</Button>
                  </div>
                </CardBody>
              </Card>

              <Card padding="md">
                <CardHeader><CardTitle>Icons & States</CardTitle></CardHeader>
                <CardBody>
                  <div className="flex flex-wrap gap-3">
                    <Button iconLeft={<Plus className="w-4 h-4" />}>New Trade</Button>
                    <Button variant="secondary" iconRight={<ArrowRight className="w-4 h-4" />}>View Report</Button>
                    <Button iconLeft={<Download className="w-4 h-4" />} variant="ghost">Export</Button>
                    <Button loading>Processing...</Button>
                    <Button disabled>Disabled</Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          </Section>

          {/* ════════ BADGES ════════ */}
          <Section id="badges" title="Badges" subtitle="Status indicators with semantic color variants.">
            <Card padding="md">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#999999] uppercase tracking-wide mb-3">Semantic</p>
                  <div className="flex flex-wrap gap-3">
                    <Badge variant="success" dot>Settled</Badge>
                    <Badge variant="warning" dot>Pending</Badge>
                    <Badge variant="error"   dot>Failed</Badge>
                    <Badge variant="info"    dot>Processing</Badge>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#999999] uppercase tracking-wide mb-3">Brand</p>
                  <div className="flex flex-wrap gap-3">
                    <Badge variant="navy">Broadridge</Badge>
                    <Badge variant="orange">Critical</Badge>
                    <Badge variant="teal">Live</Badge>
                    <Badge variant="default">Inactive</Badge>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#999999] uppercase tracking-wide mb-3">Sizes</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge size="sm">Small</Badge>
                    <Badge size="md">Medium</Badge>
                    <Badge size="lg">Large</Badge>
                  </div>
                </div>
              </div>
            </Card>
          </Section>

          {/* ════════ FORMS ════════ */}
          <Section id="forms" title="Forms" subtitle="Inputs, selects, checkboxes, and toggles.">
            <div className="grid grid-cols-2 gap-6">
              <Card padding="md">
                <CardHeader><CardTitle>Text Inputs</CardTitle></CardHeader>
                <CardBody className="space-y-4">
                  <Input label="Account Number" placeholder="Enter account ID" inputSize="md" />
                  <Input label="Search Securities" placeholder="Ticker or CUSIP" iconLeft={<Search className="w-4 h-4" />} />
                  <Input label="Email" placeholder="you@firm.com" iconLeft={<Mail className="w-4 h-4" />} hint="Primary contact email" />
                  <Input label="Password" type="password" placeholder="••••••••" iconRight={<Eye className="w-4 h-4" />} />
                  <Input label="Amount" placeholder="0.00" error="Exceeds daily limit" />
                </CardBody>
              </Card>

              <Card padding="md">
                <CardHeader><CardTitle>Select, Textarea & Toggles</CardTitle></CardHeader>
                <CardBody className="space-y-4">
                  <Select
                    label="Asset Class"
                    options={[
                      { value: "", label: "Select class…" },
                      { value: "eq", label: "Equities" },
                      { value: "fi", label: "Fixed Income" },
                      { value: "fx", label: "FX / Derivatives" },
                    ]}
                  />
                  <Textarea label="Notes" placeholder="Enter trade notes…" rows={3} />
                  <div className="flex flex-col gap-3 pt-2">
                    <Checkbox label="Enable two-factor authentication" />
                    <Checkbox label="Subscribe to settlement alerts" defaultChecked />
                    <Checkbox label="Disabled option" disabled />
                  </div>
                  <div className="flex flex-col gap-3 pt-1">
                    <Toggle checked={toggle1} onChange={setToggle1} label="Real-time data feed" />
                    <Toggle checked={toggle2} onChange={setToggle2} label="Email notifications" />
                  </div>
                </CardBody>
              </Card>
            </div>
          </Section>

          {/* ════════ CARDS ════════ */}
          <Section id="cards" title="Cards" subtitle="Composable card anatomy: header, body, footer.">
            <div className="grid grid-cols-3 gap-4">
              <Card padding="md">
                <CardHeader>
                  <CardTitle>Portfolio Value</CardTitle>
                  <Badge variant="success" size="sm" dot>Live</Badge>
                </CardHeader>
                <CardBody>
                  <p className="text-3xl font-bold text-[#003057]">$4.82M</p>
                  <p className="text-xs text-[#1E8B3D] flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3.5 h-3.5" /> +2.4% today
                  </p>
                </CardBody>
                <CardFooter>
                  <Button size="sm" variant="ghost" iconRight={<ArrowRight className="w-3.5 h-3.5" />}>Details</Button>
                </CardFooter>
              </Card>

              <Card padding="md">
                <CardHeader>
                  <CardTitle>Open Positions</CardTitle>
                  <Badge variant="warning" size="sm">12 pending</Badge>
                </CardHeader>
                <CardBody className="space-y-2">
                  {["AAPL — Long 500", "MSFT — Short 200", "GOOGL — Long 1K"].map((p) => (
                    <div key={p} className="flex items-center justify-between text-sm">
                      <span className="text-[#333333]">{p}</span>
                      <TrendingUp className="w-3.5 h-3.5 text-[#1E8B3D]" />
                    </div>
                  ))}
                </CardBody>
                <CardFooter>
                  <Button size="sm" variant="secondary">View All</Button>
                </CardFooter>
              </Card>

              <Card padding="md">
                <CardHeader>
                  <CardTitle>Risk Score</CardTitle>
                  <Badge variant="error" size="sm">High</Badge>
                </CardHeader>
                <CardBody className="space-y-3">
                  <ProgressBar value={78} variant="error"   label="Market Risk"    showValue />
                  <ProgressBar value={45} variant="warning" label="Credit Risk"    showValue />
                  <ProgressBar value={22} variant="success" label="Liquidity Risk" showValue />
                </CardBody>
                <CardFooter>
                  <Button size="sm" variant="ghost" iconLeft={<FileText className="w-3.5 h-3.5" />}>Report</Button>
                </CardFooter>
              </Card>
            </div>
          </Section>

          {/* ════════ TABLE ════════ */}
          <Section id="table" title="Table" subtitle="Data grid with status badges and row actions.">
            <Table
              columns={[
                { key: "id",       header: "Trade ID", width: "110px",
                  render: (r) => <code className="text-xs font-mono text-[#003057]">{r.id}</code> },
                { key: "security", header: "Security",
                  render: (r) => <span className="font-semibold">{r.security}</span> },
                { key: "type",     header: "Type",
                  render: (r) => (
                    <Badge variant={r.type === "BUY" ? "teal" : "orange"} size="sm">{r.type}</Badge>
                  )},
                { key: "quantity", header: "Qty",   align: "right" },
                { key: "price",    header: "Price", align: "right",
                  render: (r) => <span className="font-mono font-medium">{r.price}</span> },
                { key: "status",   header: "Status",
                  render: (r) => <Badge variant={STATUS_MAP[r.status].variant} dot>{r.status}</Badge> },
                { key: "date",     header: "Date",  align: "right",
                  render: (r) => <span className="text-[#808080] text-xs">{r.date}</span> },
                { key: "actions",  header: "",      align: "right",
                  render: () => (
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1 text-[#999999] hover:text-[#003057] transition-colors"><Eye    className="w-3.5 h-3.5" /></button>
                      <button className="p-1 text-[#999999] hover:text-[#E8612C] transition-colors"><Edit2  className="w-3.5 h-3.5" /></button>
                      <button className="p-1 text-[#999999] hover:text-[#D0021B] transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  )},
              ]}
              data={TRADES}
              hoverable
            />
          </Section>

          {/* ════════ ALERTS ════════ */}
          <Section id="alerts" title="Alerts" subtitle="Contextual feedback messages.">
            <div className="space-y-3">
              <Alert variant="success" title="Trade Settled Successfully">
                Trade TRD-0042 for 500 shares of AAPL has settled on T+2.
              </Alert>
              <Alert variant="warning" title="Approaching Position Limit" dismissible>
                Your MSFT position is at 85% of the allowed limit. Review thresholds.
              </Alert>
              <Alert variant="error" title="Settlement Failed">
                Trade TRD-0040 failed due to insufficient funds. Please review the account.
              </Alert>
              <Alert variant="info">
                System maintenance is scheduled for Sunday, March 30 at 2:00 AM ET.
              </Alert>
            </div>
          </Section>

          {/* ════════ AVATARS ════════ */}
          <Section id="avatars" title="Avatars" subtitle="Individual and group avatars.">
            <Card padding="md">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-semibold text-[#999999] uppercase tracking-wide mb-3">Sizes</p>
                  <div className="flex items-end gap-3">
                    <Avatar initials="BR" size="xs" color="navy" />
                    <Avatar initials="BR" size="sm" color="orange" />
                    <Avatar initials="BR" size="md" color="teal" />
                    <Avatar initials="BR" size="lg" color="gold" />
                    <Avatar initials="BR" size="xl" color="navy" />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#999999] uppercase tracking-wide mb-3">Group</p>
                  <AvatarGroup
                    size="md"
                    avatars={[
                      { initials: "JD", color: "navy"   },
                      { initials: "SM", color: "orange"  },
                      { initials: "AL", color: "teal"    },
                      { initials: "KR", color: "gold"    },
                      { initials: "TW", color: "navy"    },
                      { initials: "PL", color: "orange"  },
                    ]}
                    max={4}
                  />
                </div>
              </div>
            </Card>
          </Section>

          {/* ════════ NAVIGATION ════════ */}
          <Section id="navigation" title="Navigation" subtitle="Tabs, breadcrumbs, and tooltips.">
            <div className="space-y-6">
              <Card padding="md">
                <CardHeader><CardTitle>Tabs — Underline</CardTitle></CardHeader>
                <CardBody>
                  <Tabs
                    variant="underline"
                    tabs={[
                      { id: "overview", label: "Overview",  content: <div className="pt-4 text-sm text-[#666666]">Portfolio summary and performance metrics for Q1 2025.</div> },
                      { id: "trades",   label: "Trades",    content: <div className="pt-4 text-sm text-[#666666]">View all open and settled trade records.</div> },
                      { id: "reports",  label: "Reports",   content: <div className="pt-4 text-sm text-[#666666]">Regulatory and internal reporting dashboard.</div> },
                      { id: "settings2",label: "Settings",  content: <div className="pt-4 text-sm text-[#666666]">Preferences.</div>, disabled: true },
                    ]}
                  />
                </CardBody>
              </Card>

              <Card padding="md">
                <CardHeader><CardTitle>Tabs — Pill</CardTitle></CardHeader>
                <CardBody>
                  <Tabs
                    variant="pill"
                    tabs={[
                      { id: "all",    label: "All",         content: <div className="pt-4 text-sm text-[#666666]">All transactions across all accounts.</div> },
                      { id: "equity", label: "Equity",      content: <div className="pt-4 text-sm text-[#666666]">Equity positions only.</div> },
                      { id: "fi",     label: "Fixed Income", content: <div className="pt-4 text-sm text-[#666666]">Fixed income instruments.</div> },
                    ]}
                  />
                </CardBody>
              </Card>

              <Card padding="md">
                <CardHeader><CardTitle>Breadcrumbs & Tooltips</CardTitle></CardHeader>
                <CardBody className="space-y-4">
                  <Breadcrumb items={[
                    { label: "Home",      href: "#" },
                    { label: "Portfolio", href: "#" },
                    { label: "Equities",  href: "#" },
                    { label: "AAPL" },
                  ]} />
                  <div className="flex items-center gap-4 pt-2">
                    <Tooltip content="View details"    placement="top">    <Button size="sm" variant="ghost" iconLeft={<Eye      className="w-4 h-4" />}>Top</Button></Tooltip>
                    <Tooltip content="Download CSV"    placement="bottom"> <Button size="sm" variant="ghost" iconLeft={<Download className="w-4 h-4" />}>Bottom</Button></Tooltip>
                    <Tooltip content="Delete record"   placement="right">  <Button size="sm" variant="ghost" iconLeft={<Trash2   className="w-4 h-4" />}>Right</Button></Tooltip>
                    <Tooltip content="Lock account"    placement="left">   <Button size="sm" variant="ghost" iconLeft={<Lock     className="w-4 h-4" />}>Left</Button></Tooltip>
                  </div>
                </CardBody>
              </Card>
            </div>
          </Section>

          {/* ════════ FEEDBACK ════════ */}
          <Section id="feedback" title="Feedback" subtitle="Spinners and modal dialogs.">
            <div className="grid grid-cols-2 gap-6">
              <Card padding="md">
                <CardHeader><CardTitle>Spinners</CardTitle></CardHeader>
                <CardBody>
                  <div className="flex items-end gap-5">
                    <Spinner size="xs" color="navy" />
                    <Spinner size="sm" color="navy" />
                    <Spinner size="md" color="navy" />
                    <Spinner size="lg" color="orange" />
                    <Spinner size="xl" color="teal" />
                  </div>
                </CardBody>
              </Card>

              <Card padding="md">
                <CardHeader><CardTitle>Modal</CardTitle></CardHeader>
                <CardBody>
                  <Button onClick={() => setModalOpen(true)} iconLeft={<Plus className="w-4 h-4" />}>
                    Open Modal
                  </Button>
                </CardBody>
              </Card>
            </div>
          </Section>

          {/* ════════ DATA DISPLAY ════════ */}
          <Section id="data" title="Data Display" subtitle="Progress bars and stat tiles.">
            <div className="grid grid-cols-2 gap-6">
              <Card padding="md">
                <CardHeader><CardTitle>Progress Bars</CardTitle></CardHeader>
                <CardBody className="space-y-4">
                  <ProgressBar value={92} variant="navy"    label="AUM Target"       showValue />
                  <ProgressBar value={64} variant="teal"    label="Trades Processed" showValue />
                  <ProgressBar value={38} variant="orange"  label="Manual Reviews"   showValue />
                  <ProgressBar value={15} variant="error"   label="Failures"         showValue />
                  <ProgressBar value={55} variant="warning" label="Pending STP"      showValue />
                </CardBody>
              </Card>

              <Card padding="md">
                <CardHeader><CardTitle>Stat Tiles</CardTitle></CardHeader>
                <CardBody className="grid grid-cols-2 gap-3">
                  {[
                    { label: "AUM",            value: "$28.4B",  delta: "+3.2%",  up: true,  icon: <DollarSign   className="w-4 h-4" /> },
                    { label: "Daily Trades",   value: "12,847",  delta: "+8.1%",  up: true,  icon: <Activity     className="w-4 h-4" /> },
                    { label: "Fail Rate",      value: "0.42%",   delta: "-0.05%", up: false, icon: <TrendingDown className="w-4 h-4" /> },
                    { label: "Active Clients", value: "3,210",   delta: "+1.8%",  up: true,  icon: <Users        className="w-4 h-4" /> },
                  ].map(({ label, value, delta, up, icon }) => (
                    <div key={label} className="p-3 rounded-lg bg-[#F5F5F5] border border-[#E6E6E6]">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-[#808080]">{label}</span>
                        <span className="text-[#003057] opacity-60">{icon}</span>
                      </div>
                      <p className="text-lg font-bold text-[#1A1A1A]">{value}</p>
                      <p className={`text-xs flex items-center gap-0.5 mt-0.5 ${up ? "text-[#1E8B3D]" : "text-[#D0021B]"}`}>
                        {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {delta}
                      </p>
                    </div>
                  ))}
                </CardBody>
              </Card>
            </div>
          </Section>

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-[#E6E6E6] flex items-center justify-between text-xs text-[#B3B3B3]">
            <span>© 2025 Broadridge Financial Solutions — Design System v1.0</span>
            <span>Built with Next.js · Tailwind CSS · Lucide Icons</span>
          </footer>
        </main>
      </div>

      {/* ── Modal ── */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirm Trade"
        footer={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)} iconLeft={<Shield className="w-4 h-4" />}>
              Confirm Trade
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Alert variant="warning" title="Review Before Confirming">
            This action will execute a market order and cannot be reversed.
          </Alert>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[["Security", "AAPL"], ["Action", "BUY"], ["Quantity", "500 shares"], ["Est. Price", "$182.45"], ["Total Value", "$91,225.00"], ["Settlement", "T+2"]].map(([k, v]) => (
              <div key={k}>
                <p className="text-xs text-[#999999]">{k}</p>
                <p className="font-semibold text-[#1A1A1A]">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
