"use client";

import { useState } from "react";
import { Button }      from "@/components/ds/Button";
import { ButtonGroup } from "@/components/ds/ButtonGroup";
import { Chip }        from "@/components/ds/Chip";
import { TextInput }   from "@/components/ds/TextInput";
import { FeedbackText } from "@/components/ds/FeedbackText";
import { Checkbox  as DSCheckbox  } from "@/components/ds/Checkbox";
import { RadioButton              } from "@/components/ds/RadioButton";
import { Toggle    as DSToggle    } from "@/components/ds/Toggle";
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
  IconSearch as Search, IconBell as Bell, IconSettings as Settings,
  IconDownload as Download, IconPlus as Plus, IconArrowRight as ArrowRight,
  IconEye as Eye, IconDelete as Trash2, IconEdit as Edit2, IconBarChart as BarChart2,
  IconTrendingUp as TrendingUp, IconTrendingDown as TrendingDown,
  IconUsers as Users, IconDollar as DollarSign, IconActivity as Activity,
  IconShield as Shield, IconFile as FileText, IconLock as Lock, IconMail as Mail,
  // icon registry re-exported for the iconography section
  IconSearch, IconBell, IconSettings, IconMenu, IconClose, IconChevronDown,
  IconChevronRight, IconArrowLeft, IconArrowRight, IconExternalLink,
  IconMoreHorizontal, IconPlus, IconEdit, IconDelete, IconDownload, IconUpload,
  IconCopy, IconFilter, IconRefresh, IconSuccess, IconError, IconWarning,
  IconInfo, IconCheck, IconLoader, IconTrendingUp, IconTrendingDown,
  IconBarChart, IconActivity, IconDollar, IconPercent, IconCalculator,
  IconWallet, IconCreditCard, IconBank, IconSort, IconFile, IconFileNew,
  IconFileApproved, IconFolder, IconTable, IconList, IconGrid, IconDatabase,
  IconMail, IconMessage, IconUser, IconUsers, IconBuilding, IconBriefcase,
  IconShield, IconLock, IconUnlock, IconEye, IconEyeOff, IconKey,
  IconCalendar, IconClock, IconStar, IconBookmark, IconGlobe, IconHelp, IconLogOut,
} from "@/components/ds/icons";

/* ─── Sidebar nav items ──────────────────────────────────── */
const NAV_SECTIONS = [
  {
    category: "Atoms",
    items: [
      { id: "colors",        label: "Colors"        },
      { id: "typography",    label: "Typography"    },
      { id: "spacing",       label: "Spacing"       },
      { id: "icons",         label: "Icons"         },
      { id: "badges",        label: "Badge"         },
      { id: "spinner",       label: "Spinner"       },
      { id: "feedback-text", label: "Feedback Text" },
      { id: "buttons",       label: "Button"        },
      { id: "checkboxes",    label: "Checkbox"      },
      { id: "radio",         label: "Radio Button"  },
      { id: "toggles",       label: "Toggle"        },
    ],
  },
  {
    category: "Molecules",
    items: [
      { id: "text-input",    label: "Text Input"    },
      { id: "button-group",  label: "Button Group"  },
      { id: "chips",         label: "Chips"         },
      { id: "avatars",       label: "Avatars"       },
      { id: "tooltip",       label: "Tooltip"       },
      { id: "breadcrumb",    label: "Breadcrumb"    },
      { id: "progress-bar",  label: "Progress Bar"  },
    ],
  },
  {
    category: "Organisms",
    items: [
      { id: "header",        label: "Header"        },
      { id: "tabs",          label: "Tabs"          },
      { id: "cards",         label: "Cards"         },
      { id: "table",         label: "Table"         },
      { id: "alerts",        label: "Alerts"        },
      { id: "modal",         label: "Modal"         },
      { id: "forms",         label: "Forms"         },
      { id: "data",          label: "Data Display"  },
    ],
  },
];

/* ─── Color palette ─────────────────────────────────────── */
const PALETTE = [
  {
    name: "Brand (Blue)", swatches: [
      { name: "100", hex: "#fafcff" }, { name: "200", hex: "#e7f1fc" },
      { name: "300", hex: "#bad1f5" }, { name: "400", hex: "#6ca5fe" },
      { name: "500", hex: "#2662fc" }, { name: "600", hex: "#0f3db5" },
      { name: "700", hex: "#082485" }, { name: "800", hex: "#001f5a" },
      { name: "900", hex: "#000c36" },
    ],
  },
  {
    name: "Blue", swatches: [
      { name: "50",  hex: "#fafcff" }, { name: "100", hex: "#f5fafe" },
      { name: "150", hex: "#e7f1fc" }, { name: "200", hex: "#d2e3f9" },
      { name: "250", hex: "#bad1f5" }, { name: "300", hex: "#96bcf8" },
      { name: "350", hex: "#6ca5fe" }, { name: "400", hex: "#4985fd" },
      { name: "450", hex: "#2662fc" }, { name: "500", hex: "#0b49ea" },
      { name: "550", hex: "#0f3db5" }, { name: "600", hex: "#0b309d" },
      { name: "650", hex: "#082485" }, { name: "700", hex: "#032372" },
      { name: "750", hex: "#001f5a" }, { name: "800", hex: "#00164d" },
      { name: "850", hex: "#000c36" },
    ],
  },
  {
    name: "Green", swatches: [
      { name: "100", hex: "#edf4ee" }, { name: "200", hex: "#cde2d2" },
      { name: "300", hex: "#93be9c" }, { name: "400", hex: "#60a478" },
      { name: "500", hex: "#348347" }, { name: "600", hex: "#2a6e3a" },
      { name: "700", hex: "#20592e" }, { name: "800", hex: "#174423" },
      { name: "900", hex: "#0f3018" },
    ],
  },
  {
    name: "Red", swatches: [
      { name: "100", hex: "#fce9ea" }, { name: "200", hex: "#f7c2c5" },
      { name: "300", hex: "#ed838a" }, { name: "400", hex: "#e55057" },
      { name: "500", hex: "#cc2330" }, { name: "600", hex: "#a81c28" },
      { name: "700", hex: "#85151f" }, { name: "800", hex: "#620e17" },
      { name: "900", hex: "#3f080f" },
    ],
  },
  {
    name: "Orange", swatches: [
      { name: "100", hex: "#feede4" }, { name: "200", hex: "#fdcaa7" },
      { name: "300", hex: "#fca166" }, { name: "400", hex: "#f9873e" },
      { name: "500", hex: "#ee7624" }, { name: "600", hex: "#c45d1c" },
      { name: "700", hex: "#9a4615" }, { name: "800", hex: "#702f0e" },
      { name: "900", hex: "#461907" },
    ],
  },
  {
    name: "Azure", swatches: [
      { name: "100", hex: "#d9f1ff" }, { name: "200", hex: "#a6ddff" },
      { name: "300", hex: "#73c9ff" }, { name: "400", hex: "#3fb7ff" },
      { name: "500", hex: "#009fff" }, { name: "600", hex: "#0077bf" },
      { name: "700", hex: "#00578c" }, { name: "800", hex: "#002c45" },
      { name: "900", hex: "#001a2b" },
    ],
  },
  {
    name: "Chetwode", swatches: [
      { name: "100", hex: "#e6e7f9" }, { name: "200", hex: "#c5c7ef" },
      { name: "300", hex: "#a4a7e5" }, { name: "400", hex: "#8387dc" },
      { name: "500", hex: "#5a5fd0" }, { name: "600", hex: "#43489c" },
      { name: "700", hex: "#313472" }, { name: "800", hex: "#171939" },
      { name: "900", hex: "#0f0f22" },
    ],
  },
  {
    name: "Denim", swatches: [
      { name: "100", hex: "#dae5f8" }, { name: "200", hex: "#a9c2ed" },
      { name: "300", hex: "#779fe3" }, { name: "400", hex: "#477cd9" },
      { name: "500", hex: "#0a51cc" }, { name: "600", hex: "#063c99" },
      { name: "700", hex: "#052c70" }, { name: "800", hex: "#021638" },
      { name: "900", hex: "#010d21" },
    ],
  },
  {
    name: "Green Haze", swatches: [
      { name: "100", hex: "#d9f6ec" }, { name: "200", hex: "#a8ead2" },
      { name: "300", hex: "#78ddb8" }, { name: "400", hex: "#47d19f" },
      { name: "500", hex: "#03c37e" }, { name: "600", hex: "#07915f" },
      { name: "700", hex: "#066a45" }, { name: "800", hex: "#023522" },
      { name: "900", hex: "#011f15" },
    ],
  },
  {
    name: "Orange Haze", swatches: [
      { name: "100", hex: "#ffe7db" }, { name: "200", hex: "#ffc6ad" },
      { name: "300", hex: "#ffa57e" }, { name: "400", hex: "#ff854f" },
      { name: "500", hex: "#ff5c14" }, { name: "600", hex: "#bf450f" },
      { name: "700", hex: "#8c320a" }, { name: "800", hex: "#451905" },
      { name: "900", hex: "#2a0f02" },
    ],
  },
  {
    name: "Status", swatches: [
      { name: "Error Light",    hex: "#fce9ea" }, { name: "Error",         hex: "#cc2330" },
      { name: "Success Light",  hex: "#edf4ee" }, { name: "Success",       hex: "#348347" },
      { name: "Warning Light",  hex: "#feede4" }, { name: "Warning",       hex: "#ee7624" },
    ],
  },
];

/* ─── Spacing / Radius / Border tokens ──────────────────── */
const SPACING_TOKENS = [2,4,6,8,12,16,24,32,40,48,64,80,96];
const RADIUS_TOKENS  = [
  { name: "xxs", px: 2 }, { name: "xs",  px: 4 }, { name: "s",   px: 8 },
  { name: "m",   px: 12 }, { name: "l",   px: 16 }, { name: "xl",  px: 24 },
  { name: "xxl", px: 32 },
];
const BORDER_TOKENS  = [
  { name: "100", px: 1 }, { name: "200", px: 2 },
  { name: "300", px: 3 }, { name: "400", px: 4 },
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
  // Chip demos
  const [chipFilters, setChipFilters] = useState<string[]>([]);
  const [chipTags, setChipTags]       = useState(["Equities", "Fixed Income", "ETFs", "Derivatives", "Commodities"]);
  // ButtonGroup demos
  const [bgPeriod, setBgPeriod]     = useState<"yearly" | "monthly">("monthly");
  const [bgView, setBgView]         = useState<"chart" | "table" | "grid">("chart");
  const [bgPeriod3, setBgPeriod3]   = useState<"d" | "w" | "m" | "q" | "y">("m");
  const [bgSizeDemo, setBgSizeDemo] = useState<"a" | "b" | "c">("a");
  // Checkbox demos
  const [cbBasic,   setCbBasic]   = useState(false);
  const [cbChecked, setCbChecked] = useState(true);
  const [cbIndet,   setCbIndet]   = useState(false);
  const [cbLgUnchecked, setCbLgUnchecked] = useState(false);
  const [cbLgChecked,   setCbLgChecked]   = useState(true);
  // Radio demos
  const [rbGroup1, setRbGroup1] = useState("opt2");
  const [rbGroup2, setRbGroup2] = useState("b");
  // Toggle demos
  const [tg1, setTg1] = useState(false);
  const [tg2, setTg2] = useState(true);
  const [tgSm1, setTgSm1] = useState(false);
  const [tgSm2, setTgSm2] = useState(true);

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
            <nav className="flex flex-col gap-4">
              {NAV_SECTIONS.map((section) => (
                <div key={section.category}>
                  <p className="text-[10px] font-bold text-[#B3B3B3] uppercase tracking-[0.1em] px-3 mb-1">
                    {section.category}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {section.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollTo(item.id)}
                        className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors duration-100 ${
                          activeNav === item.id
                            ? "bg-[#E5EFF5] text-[#003057] font-semibold"
                            : "text-[#666666] hover:bg-[#F5F5F5] hover:text-[#1A1A1A]"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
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
              { label: "Tokens",      value: "160+", icon: <Activity    className="w-5 h-5" />, color: "orange" },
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
          <Section id="typography" title="Typography" subtitle="Inter — font primitives and semantic tokens.">
            <div className="space-y-6">
              {/* Headlines */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Headlines</h4>
                {[
                  { token: "font-headline-h1", size: "var(--font-headline-h1-size)",        weight: "var(--font-headline-h1-weight)",        lh: "var(--font-headline-h1-line-height)",        label: "H1 / 32px / 800", sample: "Portfolio Overview" },
                  { token: "font-headline-h2", size: "var(--font-headline-h2-size)",        weight: "var(--font-headline-h2-weight)",        lh: "var(--font-headline-h2-line-height)",        label: "H2 / 28px / 800", sample: "Trade Summary" },
                  { token: "font-headline-h3", size: "var(--font-headline-h3-size)",        weight: "var(--font-headline-h3-weight)",        lh: "var(--font-headline-h3-line-height)",        label: "H3 / 24px / 700", sample: "Settlement Report" },
                  { token: "font-headline-h4", size: "var(--font-headline-h4-size)",        weight: "var(--font-headline-h4-weight)",        lh: "var(--font-headline-h4-line-height)",        label: "H4 / 20px / 700", sample: "Account Details" },
                  { token: "font-headline-h5", size: "var(--font-headline-h5-size)",        weight: "var(--font-headline-h5-weight)",        lh: "var(--font-headline-h5-line-height)",        label: "H5 / 16px / 600", sample: "Section Heading" },
                ].map(({ token, size, weight, lh, label, sample }) => (
                  <div key={token} className="flex items-baseline gap-6 py-3 border-b border-[#F5F5F5] last:border-0">
                    <div className="w-36 shrink-0">
                      <p className="text-xs font-mono text-[#E8612C]">--{token}</p>
                      <p className="text-xs text-[#BBBBBB] mt-0.5">{label}</p>
                    </div>
                    <p style={{ fontSize: size, fontWeight: weight, lineHeight: lh }} className="text-[#1A1A1A] truncate">{sample}</p>
                  </div>
                ))}
              </Card>

              {/* Body */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Body</h4>
                {[
                  { token: "body-large",  weight: "regular",  fw: "var(--font-body-large-regular-weight)",   fs: "var(--font-body-large-size)",   lh: "var(--font-body-large-line-height)",   label: "16px / 400", sample: "All transactions are secured and encrypted by Broadridge." },
                  { token: "body-large",  weight: "semibold", fw: "var(--font-body-large-semibold-weight)",  fs: "var(--font-body-large-size)",   lh: "var(--font-body-large-line-height)",   label: "16px / 600", sample: "All transactions are secured and encrypted by Broadridge." },
                  { token: "body-large",  weight: "bold",     fw: "var(--font-body-large-bold-weight)",      fs: "var(--font-body-large-size)",   lh: "var(--font-body-large-line-height)",   label: "16px / 700", sample: "All transactions are secured and encrypted by Broadridge." },
                  { token: "body-medium", weight: "regular",  fw: "var(--font-body-medium-regular-weight)",  fs: "var(--font-body-medium-size)",  lh: "var(--font-body-medium-line-height)",  label: "14px / 400", sample: "Regulatory reporting powered by Broadridge Financial Solutions." },
                  { token: "body-medium", weight: "semibold", fw: "var(--font-body-medium-semibold-weight)", fs: "var(--font-body-medium-size)",  lh: "var(--font-body-medium-line-height)",  label: "14px / 600", sample: "Regulatory reporting powered by Broadridge Financial Solutions." },
                  { token: "body-medium", weight: "bold",     fw: "var(--font-body-medium-bold-weight)",     fs: "var(--font-body-medium-size)",  lh: "var(--font-body-medium-line-height)",  label: "14px / 700", sample: "Regulatory reporting powered by Broadridge Financial Solutions." },
                  { token: "body-small",  weight: "regular",  fw: "var(--font-body-small-regular-weight)",   fs: "var(--font-body-small-size)",   lh: "var(--font-body-small-line-height)",   label: "12px / 400", sample: "CUSIP: 037833100 — ISIN: US0378331005 — Settled Mar 21, 2025" },
                  { token: "body-small",  weight: "semibold", fw: "var(--font-body-small-semibold-weight)",  fs: "var(--font-body-small-size)",   lh: "var(--font-body-small-line-height)",   label: "12px / 600", sample: "CUSIP: 037833100 — ISIN: US0378331005 — Settled Mar 21, 2025" },
                  { token: "body-small",  weight: "bold",     fw: "var(--font-body-small-bold-weight)",      fs: "var(--font-body-small-size)",   lh: "var(--font-body-small-line-height)",   label: "12px / 700", sample: "CUSIP: 037833100 — ISIN: US0378331005 — Settled Mar 21, 2025" },
                ].map(({ token, weight, fw, fs, lh, label, sample }) => (
                  <div key={`${token}-${weight}`} className="flex items-baseline gap-6 py-3 border-b border-[#F5F5F5] last:border-0">
                    <div className="w-36 shrink-0">
                      <p className="text-xs font-mono text-[#E8612C]">--{token}-{weight}</p>
                      <p className="text-xs text-[#BBBBBB] mt-0.5">{label}</p>
                    </div>
                    <p style={{ fontSize: fs, fontWeight: fw, lineHeight: lh }} className="text-[#1A1A1A] truncate">{sample}</p>
                  </div>
                ))}
              </Card>

              {/* Utility */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Utility</h4>
                <div className="flex items-baseline gap-6 py-3">
                  <div className="w-36 shrink-0">
                    <p className="text-xs font-mono text-[#E8612C]">--utility-link</p>
                    <p className="text-xs text-[#BBBBBB] mt-0.5">14px / 600</p>
                  </div>
                  <p style={{ fontSize: "var(--font-utility-link-size)", fontWeight: "var(--font-utility-link-weight)", lineHeight: "var(--font-utility-link-line-height)", color: "#2662fc", textDecoration: "underline" }}>
                    View settlement details →
                  </p>
                </div>
              </Card>
            </div>
          </Section>

          {/* ════════ SPACING / RADIUS / BORDER ════════ */}
          <Section id="spacing" title="Spacing & Radius" subtitle="Pixel-scale primitives for spacing, border radius, and stroke width.">
            <div className="space-y-8">
              {/* Spacing */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Spacing</h4>
                <div className="flex flex-wrap items-end gap-4">
                  {SPACING_TOKENS.map((px) => (
                    <div key={px} className="flex flex-col items-center gap-2">
                      <div
                        className="bg-[#2662fc] rounded-sm"
                        style={{ width: px, height: px }}
                      />
                      <span className="text-xs font-mono text-[#666]">sp-{px}</span>
                      <span className="text-xs text-[#999]">{px}px</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Radius */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Border Radius</h4>
                <div className="flex flex-wrap items-end gap-6">
                  {RADIUS_TOKENS.map(({ name, px }) => (
                    <div key={name} className="flex flex-col items-center gap-2">
                      <div
                        className="w-12 h-12 bg-[#e7f1fc] border-2 border-[#2662fc]"
                        style={{ borderRadius: px }}
                      />
                      <span className="text-xs font-mono text-[#666]">{name}</span>
                      <span className="text-xs text-[#999]">{px}px</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Border widths */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Border Width</h4>
                <div className="flex flex-wrap items-end gap-6">
                  {BORDER_TOKENS.map(({ name, px }) => (
                    <div key={name} className="flex flex-col items-center gap-2">
                      <div
                        className="w-16 h-8 bg-[#e7f1fc] rounded"
                        style={{ outline: `${px}px solid #2662fc` }}
                      />
                      <span className="text-xs font-mono text-[#666]">{name}</span>
                      <span className="text-xs text-[#999]">{px}px</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </Section>

          {/* ════════ ICONS ════════ */}
          <Section id="icons" title="Iconography" subtitle="Lucide React icons — always import from @/components/ds/icons, never directly from lucide-react.">
            <div className="space-y-6">
              {[
                {
                  group: "Navigation & UI",
                  icons: [
                    { name: "IconSearch",        el: <IconSearch        className="w-5 h-5" /> },
                    { name: "IconBell",          el: <IconBell          className="w-5 h-5" /> },
                    { name: "IconSettings",      el: <IconSettings      className="w-5 h-5" /> },
                    { name: "IconMenu",          el: <IconMenu          className="w-5 h-5" /> },
                    { name: "IconClose",         el: <IconClose         className="w-5 h-5" /> },
                    { name: "IconChevronDown",   el: <IconChevronDown   className="w-5 h-5" /> },
                    { name: "IconChevronRight",  el: <IconChevronRight  className="w-5 h-5" /> },
                    { name: "IconArrowLeft",     el: <IconArrowLeft     className="w-5 h-5" /> },
                    { name: "IconArrowRight",    el: <IconArrowRight    className="w-5 h-5" /> },
                    { name: "IconExternalLink",  el: <IconExternalLink  className="w-5 h-5" /> },
                    { name: "IconMoreHorizontal",el: <IconMoreHorizontal className="w-5 h-5" /> },
                  ],
                },
                {
                  group: "Actions",
                  icons: [
                    { name: "IconPlus",     el: <IconPlus     className="w-5 h-5" /> },
                    { name: "IconEdit",     el: <IconEdit     className="w-5 h-5" /> },
                    { name: "IconDelete",   el: <IconDelete   className="w-5 h-5" /> },
                    { name: "IconDownload", el: <IconDownload className="w-5 h-5" /> },
                    { name: "IconUpload",   el: <IconUpload   className="w-5 h-5" /> },
                    { name: "IconCopy",     el: <IconCopy     className="w-5 h-5" /> },
                    { name: "IconFilter",   el: <IconFilter   className="w-5 h-5" /> },
                    { name: "IconRefresh",  el: <IconRefresh  className="w-5 h-5" /> },
                    { name: "IconSort",     el: <IconSort     className="w-5 h-5" /> },
                  ],
                },
                {
                  group: "Status & Feedback",
                  icons: [
                    { name: "IconSuccess", el: <IconSuccess className="w-5 h-5 text-[#348347]" /> },
                    { name: "IconError",   el: <IconError   className="w-5 h-5 text-[#cc2330]" /> },
                    { name: "IconWarning", el: <IconWarning className="w-5 h-5 text-[#ee7624]" /> },
                    { name: "IconInfo",    el: <IconInfo    className="w-5 h-5 text-[#0a51cc]" /> },
                    { name: "IconCheck",   el: <IconCheck   className="w-5 h-5" /> },
                    { name: "IconLoader",  el: <IconLoader  className="w-5 h-5 animate-spin" /> },
                    { name: "IconAlert",   el: <IconInfo    className="w-5 h-5" /> },
                  ],
                },
                {
                  group: "Data & Finance",
                  icons: [
                    { name: "IconTrendingUp",   el: <IconTrendingUp   className="w-5 h-5" /> },
                    { name: "IconTrendingDown", el: <IconTrendingDown className="w-5 h-5" /> },
                    { name: "IconBarChart",     el: <IconBarChart     className="w-5 h-5" /> },
                    { name: "IconActivity",     el: <IconActivity     className="w-5 h-5" /> },
                    { name: "IconDollar",       el: <IconDollar       className="w-5 h-5" /> },
                    { name: "IconPercent",      el: <IconPercent      className="w-5 h-5" /> },
                    { name: "IconCalculator",   el: <IconCalculator   className="w-5 h-5" /> },
                    { name: "IconWallet",       el: <IconWallet       className="w-5 h-5" /> },
                    { name: "IconCreditCard",   el: <IconCreditCard   className="w-5 h-5" /> },
                    { name: "IconBank",         el: <IconBank         className="w-5 h-5" /> },
                  ],
                },
                {
                  group: "Documents",
                  icons: [
                    { name: "IconFile",         el: <IconFile         className="w-5 h-5" /> },
                    { name: "IconFileNew",      el: <IconFileNew      className="w-5 h-5" /> },
                    { name: "IconFileApproved", el: <IconFileApproved className="w-5 h-5" /> },
                    { name: "IconFolder",       el: <IconFolder       className="w-5 h-5" /> },
                    { name: "IconTable",        el: <IconTable        className="w-5 h-5" /> },
                    { name: "IconList",         el: <IconList         className="w-5 h-5" /> },
                    { name: "IconGrid",         el: <IconGrid         className="w-5 h-5" /> },
                    { name: "IconDatabase",     el: <IconDatabase     className="w-5 h-5" /> },
                  ],
                },
                {
                  group: "People & Security",
                  icons: [
                    { name: "IconUser",     el: <IconUser     className="w-5 h-5" /> },
                    { name: "IconUsers",    el: <IconUsers    className="w-5 h-5" /> },
                    { name: "IconBuilding", el: <IconBuilding className="w-5 h-5" /> },
                    { name: "IconBriefcase",el: <IconBriefcase className="w-5 h-5" /> },
                    { name: "IconMail",     el: <IconMail     className="w-5 h-5" /> },
                    { name: "IconMessage",  el: <IconMessage  className="w-5 h-5" /> },
                    { name: "IconShield",   el: <IconShield   className="w-5 h-5" /> },
                    { name: "IconLock",     el: <IconLock     className="w-5 h-5" /> },
                    { name: "IconUnlock",   el: <IconUnlock   className="w-5 h-5" /> },
                    { name: "IconEye",      el: <IconEye      className="w-5 h-5" /> },
                    { name: "IconEyeOff",   el: <IconEyeOff   className="w-5 h-5" /> },
                    { name: "IconKey",      el: <IconKey      className="w-5 h-5" /> },
                  ],
                },
                {
                  group: "Misc",
                  icons: [
                    { name: "IconCalendar", el: <IconCalendar className="w-5 h-5" /> },
                    { name: "IconClock",    el: <IconClock    className="w-5 h-5" /> },
                    { name: "IconStar",     el: <IconStar     className="w-5 h-5" /> },
                    { name: "IconBookmark", el: <IconBookmark className="w-5 h-5" /> },
                    { name: "IconGlobe",    el: <IconGlobe    className="w-5 h-5" /> },
                    { name: "IconHelp",     el: <IconHelp     className="w-5 h-5" /> },
                    { name: "IconLogOut",   el: <IconLogOut   className="w-5 h-5" /> },
                  ],
                },
              ].map(({ group, icons }) => (
                <Card key={group} padding="md">
                  <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">{group}</h4>
                  <div className="flex flex-wrap gap-3">
                    {icons.map(({ name, el }) => (
                      <Tooltip key={name} content={name}>
                        <div className="flex flex-col items-center gap-1.5 p-3 rounded-lg border border-[#F0F0F0] hover:border-[#2662fc] hover:bg-[#fafcff] transition-colors cursor-default w-[72px]">
                          <div className="text-[#333]">{el}</div>
                          <span className="text-[10px] text-[#999] font-mono text-center leading-tight break-all">{name.replace("Icon", "")}</span>
                        </div>
                      </Tooltip>
                    ))}
                  </div>
                </Card>
              ))}

              {/* Usage note */}
              <Card padding="md" className="border-l-4 border-l-[#2662fc]">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-2">Usage</h4>
                <pre className="text-xs font-mono text-[#555] bg-[#F8F9FA] rounded p-3 overflow-x-auto">{`import { IconSearch, IconBell, IconTrendingUp } from "@/components/ds/icons";

// Always size with className, never hardcoded style
<IconSearch className="w-4 h-4" />   // 16px
<IconSearch className="w-5 h-5" />   // 20px
<IconSearch className="w-6 h-6" />   // 24px`}</pre>
              </Card>
            </div>
          </Section>

          {/* ════════ BADGES ════════ */}
          <Section id="badges" title="Badge" subtitle="Status indicators with semantic color variants.">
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

          {/* ════════ SPINNER ════════ */}
          <Section id="spinner" title="Spinner" subtitle="Loading indicator in five sizes.">
            <Card padding="md">
              <div className="flex items-end gap-5">
                <Spinner size="xs" color="navy" />
                <Spinner size="sm" color="navy" />
                <Spinner size="md" color="navy" />
                <Spinner size="lg" color="orange" />
                <Spinner size="xl" color="teal" />
              </div>
            </Card>
          </Section>

          {/* ════════ FEEDBACK TEXT ════════ */}
          <Section id="feedback-text" title="Feedback Text" subtitle="Helper and validation messages below inputs or as standalone field annotations.">
            <div className="space-y-6">

              {/* Types */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Types — Default size</h4>
                <p className="text-xs text-[#808080] mb-4">Each type pairs a semantic icon with a matching text colour.</p>
                <div className="flex flex-col gap-3">
                  <FeedbackText type="default" text="Your session will expire in 15 minutes." />
                  <FeedbackText type="error"   text="Amount exceeds your daily transfer limit of $50,000." />
                  <FeedbackText type="info"    text="Settlement is T+2 for equity trades." />
                  <FeedbackText type="success" text="Trade confirmed and queued for settlement." />
                  <FeedbackText type="warning" text="Price is 3% above last close. Review before submitting." />
                </div>
              </Card>

              {/* Small size */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Small size</h4>
                <p className="text-xs text-[#808080] mb-4">12px text + 12px icon — use inside compact form rows.</p>
                <div className="flex flex-col gap-2.5">
                  <FeedbackText size="sm" type="default" text="Helper text for this field." />
                  <FeedbackText size="sm" type="error"   text="This field is required." />
                  <FeedbackText size="sm" type="info"    text="Auto-populated from your profile." />
                  <FeedbackText size="sm" type="success" text="Verified successfully." />
                  <FeedbackText size="sm" type="warning" text="Value outside normal range." />
                </div>
              </Card>

              {/* In context */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">In context — below input fields</h4>
                <p className="text-xs text-[#808080] mb-5">FeedbackText is composed inside TextInput automatically via the hint/error props.</p>
                <div className="grid grid-cols-2 gap-5">
                  <TextInput label="CUSIP" placeholder="e.g. 037833100" hint="9-character identifier" />
                  <TextInput label="Notional" placeholder="0.00" error="Exceeds position limit" iconLeft={<DollarSign className="w-full h-full" />} />
                  <TextInput
                    label="Trade notes"
                    placeholder="Optional notes…"
                    hint="Max 120 characters"
                    showCounter
                    maxLength={120}
                  />
                  <TextInput label="Locked field" locked value="USD" hint="Currency is set by account default." />
                </div>
              </Card>

            </div>
          </Section>

          {/* ════════ BUTTONS ════════ */}
          <Section id="buttons" title="Buttons" subtitle="Four variants — Primary, Secondary, Tertiary, Destructive — plus Link.">
            <div className="space-y-6">

              {/* Variants — mirrors Figma layout */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Variants</h4>
                <p className="text-xs text-[#808080] mb-4">Use one primary per context. Secondary/Tertiary for supporting actions. Destructive only for irreversible actions.</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-3">Primary — main CTA</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="primary">Submit</Button>
                      <Button variant="primary" iconLeft={<Plus className="w-4 h-4" />}>Add</Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-3">Secondary — supporting action</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="secondary">Save</Button>
                      <Button variant="secondary">Cancel</Button>
                      <Button variant="secondary">Save Draft</Button>
                      <Button variant="secondary" iconLeft={<Download className="w-4 h-4" />}>Export</Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-3">Tertiary — least priority</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="tertiary">Edit</Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-3">Destructive — irreversible actions</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="destructive" iconLeft={<Trash2 className="w-4 h-4" />}>Delete</Button>
                      <Button variant="destructive">Remove</Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-3">Link — inline / navigation</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="link">Edit</Button>
                      <Button variant="link" iconLeft={<ArrowRight className="w-4 h-4" />}>View Details</Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Figma layout patterns */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Common Button Layouts</h4>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-[#999] mb-2">Confirm flow</p>
                    <div className="flex gap-3">
                      <Button variant="secondary">Save</Button>
                      <Button variant="primary">Submit</Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-[#999] mb-2">Edit flow</p>
                    <div className="flex gap-3">
                      <Button variant="tertiary">Edit</Button>
                      <Button variant="secondary">Save</Button>
                      <Button variant="primary">Submit</Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-[#999] mb-2">Form footer (space-between)</p>
                    <div className="flex items-center justify-between max-w-md">
                      <Button variant="tertiary">Edit</Button>
                      <div className="flex gap-3">
                        <Button variant="secondary">Cancel</Button>
                        <Button variant="secondary">Save Draft</Button>
                        <Button variant="primary">Submit</Button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-[#999] mb-2">Link + actions</p>
                    <div className="flex items-center gap-3">
                      <Button variant="link">Edit</Button>
                      <Button variant="secondary">Save</Button>
                      <Button variant="primary">Submit</Button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Sizes */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Sizes</h4>
                <div className="flex items-end flex-wrap gap-3">
                  <Button size="xs">XSmall</Button>
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium (default)</Button>
                  <Button size="lg">Large</Button>
                  <Button size="xl">XLarge</Button>
                </div>
              </Card>

              {/* States */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">States</h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Button iconLeft={<Plus className="w-4 h-4" />}>New Trade</Button>
                  <Button variant="secondary" iconRight={<ArrowRight className="w-4 h-4" />}>View Report</Button>
                  <Button variant="tertiary" iconLeft={<Download className="w-4 h-4" />}>Export</Button>
                  <Button loading>Processing...</Button>
                  <Button disabled>Disabled</Button>
                  <Button variant="secondary" disabled>Disabled</Button>
                </div>
              </Card>
            </div>
          </Section>

          {/* ════════ CHECKBOXES ════════ */}
          <Section id="checkboxes" title="Checkboxes" subtitle="Accessible checkboxes with label, supporting text, indeterminate state, and two sizes.">
            <div className="space-y-6">

              {/* States */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">States — Small (default)</h4>
                <p className="text-xs text-[#808080] mb-4">Unchecked, checked, indeterminate, and disabled variants.</p>
                <div className="flex flex-wrap gap-8">
                  <DSCheckbox
                    label="Unchecked"
                    checked={cbBasic}
                    onChange={setCbBasic}
                  />
                  <DSCheckbox
                    label="Checked"
                    checked={cbChecked}
                    onChange={setCbChecked}
                  />
                  <DSCheckbox
                    label="Indeterminate"
                    indeterminate
                    checked={cbIndet}
                    onChange={setCbIndet}
                  />
                  <DSCheckbox
                    label="Disabled unchecked"
                    disabled
                  />
                  <DSCheckbox
                    label="Disabled checked"
                    checked
                    disabled
                  />
                </div>
              </Card>

              {/* With supporting text */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">With Supporting Text</h4>
                <p className="text-xs text-[#808080] mb-4">Secondary line provides additional context below the label.</p>
                <div className="flex flex-col gap-4">
                  <DSCheckbox
                    label="Enable two-factor authentication"
                    supportingText="Adds an extra layer of security to your account."
                    checked={cbBasic}
                    onChange={setCbBasic}
                  />
                  <DSCheckbox
                    label="Subscribe to settlement alerts"
                    supportingText="Receive email notifications when trades settle."
                    checked={cbChecked}
                    onChange={setCbChecked}
                  />
                  <DSCheckbox
                    label="Marketing emails"
                    supportingText="We'll send you product updates and news."
                    disabled
                  />
                </div>
              </Card>

              {/* Large size */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Large Size</h4>
                <p className="text-xs text-[#808080] mb-4">24px box — use in forms with more vertical breathing room.</p>
                <div className="flex flex-wrap gap-8">
                  <DSCheckbox
                    size="lg"
                    label="Unchecked"
                    checked={cbLgUnchecked}
                    onChange={setCbLgUnchecked}
                  />
                  <DSCheckbox
                    size="lg"
                    label="Checked"
                    checked={cbLgChecked}
                    onChange={setCbLgChecked}
                  />
                  <DSCheckbox
                    size="lg"
                    label="With supporting text"
                    supportingText="Large variant with sub-label."
                    checked={cbLgChecked}
                    onChange={setCbLgChecked}
                  />
                  <DSCheckbox
                    size="lg"
                    label="Disabled"
                    disabled
                  />
                </div>
              </Card>

            </div>
          </Section>

          {/* ════════ RADIO BUTTONS ════════ */}
          <Section id="radio" title="Radio Buttons" subtitle="Single-selection controls. Use when exactly one option from a set must be chosen.">
            <div className="space-y-6">

              {/* Group demo */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Selection Group — Small</h4>
                <p className="text-xs text-[#808080] mb-4">One active selection at a time. Hover shows blue border preview.</p>
                <div className="flex flex-col gap-3">
                  {[
                    { value: "opt1", label: "Equities" },
                    { value: "opt2", label: "Fixed Income" },
                    { value: "opt3", label: "FX / Derivatives" },
                    { value: "opt4", label: "Commodities" },
                  ].map((opt) => (
                    <RadioButton
                      key={opt.value}
                      name="asset-class"
                      value={opt.value}
                      label={opt.label}
                      checked={rbGroup1 === opt.value}
                      onChange={setRbGroup1}
                    />
                  ))}
                </div>
                <p className="text-xs text-[#808080] mt-3">
                  Selected: <span className="font-semibold text-[#0b49ea]">{rbGroup1}</span>
                </p>
              </Card>

              {/* With supporting text */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">With Supporting Text</h4>
                <p className="text-xs text-[#808080] mb-4">Each option can carry a descriptive sub-label.</p>
                <div className="flex flex-col gap-4">
                  {[
                    { value: "a", label: "Standard settlement",   sub: "T+2 business days" },
                    { value: "b", label: "Same-day settlement",   sub: "Intraday, subject to availability" },
                    { value: "c", label: "Next-day settlement",   sub: "T+1 business day" },
                  ].map((opt) => (
                    <RadioButton
                      key={opt.value}
                      name="settlement"
                      value={opt.value}
                      label={opt.label}
                      supportingText={opt.sub}
                      checked={rbGroup2 === opt.value}
                      onChange={setRbGroup2}
                    />
                  ))}
                </div>
              </Card>

              {/* Large + disabled */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Large Size & Disabled</h4>
                <p className="text-xs text-[#808080] mb-4">24px circle — matches large checkbox scale.</p>
                <div className="flex flex-wrap gap-8">
                  <RadioButton size="lg" label="Unchecked" name="lg-demo" value="x" checked={false} />
                  <RadioButton size="lg" label="Selected"  name="lg-demo" value="y" checked={true}  />
                  <RadioButton size="lg" label="Disabled"  name="lg-demo" value="z" disabled />
                  <RadioButton size="lg" label="Disabled checked" name="lg-demo2" value="w" checked disabled />
                </div>
              </Card>

            </div>
          </Section>

          {/* ════════ TOGGLES ════════ */}
          <Section id="toggles" title="Toggles" subtitle="Binary on/off switch. Use for settings that take immediate effect without a submit step.">
            <div className="space-y-6">

              {/* Default size */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Default Size (40×24px)</h4>
                <p className="text-xs text-[#808080] mb-4">Standard toggle with optional label and supporting text.</p>
                <div className="flex flex-col gap-4">
                  <DSToggle
                    label="Real-time data feed"
                    checked={tg1}
                    onChange={setTg1}
                  />
                  <DSToggle
                    label="Email notifications"
                    supportingText="Receive alerts when trades require attention."
                    checked={tg2}
                    onChange={setTg2}
                  />
                  <DSToggle
                    label="Disabled — off"
                    disabled
                  />
                  <DSToggle
                    label="Disabled — on"
                    checked
                    disabled
                  />
                </div>
              </Card>

              {/* Small size */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Small Size (28×16px)</h4>
                <p className="text-xs text-[#808080] mb-4">Compact variant for dense UI or inline usage.</p>
                <div className="flex flex-col gap-3">
                  <DSToggle
                    size="sm"
                    label="Dark mode"
                    checked={tgSm1}
                    onChange={setTgSm1}
                  />
                  <DSToggle
                    size="sm"
                    label="Compact layout"
                    checked={tgSm2}
                    onChange={setTgSm2}
                  />
                  <DSToggle
                    size="sm"
                    label="Disabled"
                    disabled
                  />
                </div>
              </Card>

              {/* Toggle without labels */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Standalone (no label)</h4>
                <p className="text-xs text-[#808080] mb-4">Use when the surrounding UI context makes the purpose self-evident.</p>
                <div className="flex items-center gap-6">
                  <DSToggle checked={tg1} onChange={setTg1} />
                  <DSToggle checked={tg2} onChange={setTg2} />
                  <DSToggle size="sm" checked={tgSm1} onChange={setTgSm1} />
                  <DSToggle size="sm" checked={tgSm2} onChange={setTgSm2} />
                  <DSToggle disabled />
                  <DSToggle checked disabled />
                </div>
              </Card>

            </div>
          </Section>

          {/* ════════ TEXT INPUT ════════ */}
          <Section id="text-input" title="Text Input" subtitle="Full-featured text input — three styles, two sizes, all states, optional label tooltip and character counter.">
            <div className="space-y-6">

              {/* States — Primary */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Primary — all states</h4>
                <p className="text-xs text-[#808080] mb-5">Default, filled, hover (CSS), focus, error, locked.</p>
                <div className="grid grid-cols-2 gap-5">
                  <TextInput label="Default" placeholder="Placeholder text" />
                  <TextInput label="With value" placeholder="Placeholder text" defaultValue="AAPL — Equities" />
                  <TextInput
                    label="Required field"
                    required
                    placeholder="Account number"
                  />
                  <TextInput
                    label="With info tooltip"
                    infoTooltip="Settlement cycle is T+2 for equities."
                    placeholder="Settlement type"
                  />
                  <TextInput
                    label="Error state"
                    error="Amount exceeds daily limit"
                    defaultValue="$9,999,999"
                  />
                  <TextInput
                    label="Locked (read-only)"
                    locked
                    value="TR-20240315-0042"
                  />
                </div>
              </Card>

              {/* Icons */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">With leading & trailing icons</h4>
                <p className="text-xs text-[#808080] mb-5">Icons slot into left and/or right of the input field.</p>
                <div className="grid grid-cols-2 gap-5">
                  <TextInput
                    label="Search"
                    placeholder="Search securities…"
                    iconLeft={<Search className="w-full h-full" />}
                  />
                  <TextInput
                    label="Email"
                    placeholder="you@firm.com"
                    iconLeft={<Mail className="w-full h-full" />}
                    iconRight={<IconCheck className="w-full h-full text-[#348347]" />}
                  />
                  <TextInput
                    label="Amount"
                    placeholder="0.00"
                    iconLeft={<DollarSign className="w-full h-full" />}
                    required
                    infoTooltip="Enter the notional value in USD."
                  />
                  <TextInput
                    label="Notes"
                    placeholder="Trade notes…"
                    iconRight={<Edit2 className="w-full h-full" />}
                    showCounter
                    maxLength={120}
                  />
                </div>
              </Card>

              {/* Styles */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Style variants</h4>
                <p className="text-xs text-[#808080] mb-5">Primary (white + border), Secondary (tinted bg), Tertiary (ghost — border appears on hover/focus).</p>
                <div className="grid grid-cols-3 gap-5">
                  <TextInput inputStyle="primary"   label="Primary"   placeholder="Enter value…" />
                  <TextInput inputStyle="secondary" label="Secondary" placeholder="Enter value…" />
                  <TextInput inputStyle="tertiary"  label="Tertiary"  placeholder="Enter value…" />
                </div>
              </Card>

              {/* Sizes */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Sizes</h4>
                <p className="text-xs text-[#808080] mb-5">Default (40px / text-sm) and Small (32px / text-xs).</p>
                <div className="grid grid-cols-2 gap-5">
                  <TextInput size="default" label="Default (40px)" placeholder="Account number" iconLeft={<Search className="w-full h-full" />} />
                  <TextInput size="sm"      label="Small (32px)"   placeholder="Account number" iconLeft={<Search className="w-full h-full" />} />
                  <TextInput size="default" label="Default — error" error="Invalid format" defaultValue="bad-val" />
                  <TextInput size="sm"      label="Small — error"   error="Invalid format" defaultValue="bad-val" />
                </div>
              </Card>

              {/* Horizontal label */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Horizontal label (VerticalLabel: No)</h4>
                <p className="text-xs text-[#808080] mb-5">Label appears inline to the left. Common in dense filter rows.</p>
                <div className="space-y-4 max-w-lg">
                  <TextInput verticalLabel={false} label="Asset Class" placeholder="e.g. Equities" />
                  <TextInput verticalLabel={false} label="Trade ID"    placeholder="TR-20240315-…" required />
                  <TextInput verticalLabel={false} label="Amount"      placeholder="0.00" error="Required field" iconLeft={<DollarSign className="w-full h-full" />} />
                </div>
              </Card>

            </div>
          </Section>

          {/* ════════ BUTTON GROUP ════════ */}
          <Section id="button-group" title="Button Group" subtitle="Segmented controls that organise mutually-exclusive options. Supports text, icon-only, and mixed variants in three sizes.">
            <div className="space-y-6">

              {/* Text variants */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Text options</h4>
                <p className="text-xs text-[#808080] mb-4">Use for toggling between named views or time periods.</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-3">Two options — S size</p>
                    <ButtonGroup
                      size="S"
                      value={bgPeriod}
                      onChange={setBgPeriod}
                      options={[
                        { value: "yearly",  label: "Yearly"  },
                        { value: "monthly", label: "Monthly" },
                      ]}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-3">Five options — M size</p>
                    <ButtonGroup
                      size="M"
                      value={bgPeriod3}
                      onChange={setBgPeriod3}
                      options={[
                        { value: "d", label: "1D" },
                        { value: "w", label: "1W" },
                        { value: "m", label: "1M" },
                        { value: "q", label: "1Q" },
                        { value: "y", label: "1Y" },
                      ]}
                    />
                  </div>
                </div>
              </Card>

              {/* Icon-only variant */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Icon-only options</h4>
                <p className="text-xs text-[#808080] mb-4">Use when the icon alone communicates the action — e.g. view-mode toggles.</p>
                <div className="flex flex-wrap items-center gap-4">
                  <ButtonGroup
                    size="S"
                    value={bgView}
                    onChange={setBgView}
                    options={[
                      { value: "chart", icon: <IconBarChart className="w-4 h-4" /> },
                      { value: "table", icon: <IconTable    className="w-4 h-4" /> },
                    ]}
                  />
                  <ButtonGroup
                    size="M"
                    value={bgView}
                    onChange={setBgView}
                    options={[
                      { value: "chart", icon: <IconBarChart className="w-4 h-4" /> },
                      { value: "table", icon: <IconTable    className="w-4 h-4" /> },
                    ]}
                  />
                  <ButtonGroup
                    size="M"
                    value={bgView}
                    onChange={setBgView}
                    options={[
                      { value: "chart", icon: <IconBarChart className="w-4 h-4" /> },
                      { value: "table", icon: <IconTable    className="w-4 h-4" /> },
                      { value: "grid",  icon: <IconGrid     className="w-4 h-4" /> },
                    ]}
                  />
                </div>
              </Card>

              {/* Sizes */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Sizes</h4>
                <div className="flex flex-wrap items-end gap-4">
                  {(["S", "M", "L"] as const).map((sz) => (
                    <div key={sz} className="flex flex-col items-start gap-2">
                      <p className="text-xs text-[#999]">{sz}</p>
                      <ButtonGroup
                        size={sz}
                        value={bgSizeDemo}
                        onChange={setBgSizeDemo}
                        options={[
                          { value: "a", label: "Option A" },
                          { value: "b", label: "Option B" },
                          { value: "c", label: "Option C" },
                        ]}
                      />
                    </div>
                  ))}
                </div>
              </Card>

            </div>
          </Section>

          {/* ════════ CHIPS ════════ */}
          <Section id="chips" title="Chips" subtitle="Compact interactive elements for filters and tags. For static labels use Badge instead.">
            <div className="space-y-6">

              {/* Filter chips — toggle selection */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Filter chips</h4>
                <p className="text-xs text-[#808080] mb-4">Click to toggle. Multiple selections allowed. Selected state shows blue fill + border.</p>
                <div className="flex flex-wrap gap-2">
                  {["Equities", "Fixed Income", "FX", "Rates", "Commodities", "Credit"].map((f) => (
                    <Chip
                      key={f}
                      label={f}
                      selected={chipFilters.includes(f)}
                      onClick={() =>
                        setChipFilters((prev) =>
                          prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
                        )
                      }
                    />
                  ))}
                </div>
                {chipFilters.length > 0 && (
                  <p className="text-xs text-[#808080] mt-3">
                    Selected: <span className="font-semibold text-[#0b49ea]">{chipFilters.join(", ")}</span>
                  </p>
                )}
              </Card>

              {/* Removable chips */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Removable chips</h4>
                <p className="text-xs text-[#808080] mb-4">Applied filters — tap × to remove.</p>
                <div className="flex flex-wrap gap-2">
                  {chipTags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      onRemove={() => setChipTags((prev) => prev.filter((t) => t !== tag))}
                    />
                  ))}
                  {chipTags.length === 0 && (
                    <button
                      className="text-xs text-[#0b49ea] underline"
                      onClick={() => setChipTags(["Equities", "Fixed Income", "ETFs", "Derivatives", "Commodities"])}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </Card>

              {/* Sizes */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Sizes</h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-2">Default (32px)</p>
                    <div className="flex flex-wrap gap-2">
                      <Chip label="Default"            />
                      <Chip label="With remove"  onRemove={() => {}} />
                      <Chip label="Selected"    selected />
                      <Chip label="Sel + remove" selected onRemove={() => {}} />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#999] uppercase tracking-wide mb-2">Small (24px)</p>
                    <div className="flex flex-wrap gap-2">
                      <Chip label="Default"            size="sm" />
                      <Chip label="With remove"  size="sm" onRemove={() => {}} />
                      <Chip label="Selected"    size="sm" selected />
                      <Chip label="Sel + remove" size="sm" selected onRemove={() => {}} />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Color variants */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Color variants</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-[#999] mb-2">Grey — use on white backgrounds</p>
                    <div className="flex flex-wrap gap-2 bg-white p-3 rounded-[8px] border border-[#f0f0f0]">
                      <Chip label="Asset Class" color="grey" />
                      <Chip label="Equities"    color="grey" selected />
                      <Chip label="FX"          color="grey" onRemove={() => {}} />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-[#999] mb-2">White — use on grey/tinted backgrounds</p>
                    <div className="flex flex-wrap gap-2 bg-[#f2f4f5] p-3 rounded-[8px]">
                      <Chip label="Asset Class" color="white" />
                      <Chip label="Equities"    color="white" selected />
                      <Chip label="FX"          color="white" onRemove={() => {}} />
                    </div>
                  </div>
                </div>
              </Card>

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

          {/* ════════ TOOLTIP ════════ */}
          <Section id="tooltip" title="Tooltip" subtitle="Contextual label that appears on hover. Dark surface, 8px radius, directional placement.">
            <div className="space-y-6">

              {/* Placements */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">Placement</h4>
                <p className="text-xs text-[#808080] mb-6">Four positions: top (default), bottom, left, right.</p>
                <div className="flex flex-wrap items-center gap-8 py-4">
                  {(["top", "bottom", "left", "right"] as const).map((p) => (
                    <Tooltip key={p} content={`Placement: ${p}`} placement={p}>
                      <Button variant="secondary" size="sm">{p}</Button>
                    </Tooltip>
                  ))}
                </div>
              </Card>

              {/* On icon buttons */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">On icon buttons</h4>
                <p className="text-xs text-[#808080] mb-5">Hover each icon to reveal its label — used in toolbars and action rows.</p>
                <div className="flex items-center gap-3">
                  {[
                    { icon: <Download className="w-4 h-4" />,  tip: "Export CSV" },
                    { icon: <IconFilter className="w-4 h-4" />, tip: "Filter results" },
                    { icon: <IconRefresh className="w-4 h-4" />, tip: "Refresh data" },
                    { icon: <IconEdit className="w-4 h-4" />,   tip: "Edit record" },
                    { icon: <IconDelete className="w-4 h-4" />, tip: "Delete record" },
                    { icon: <Settings className="w-4 h-4" />,   tip: "Settings" },
                  ].map(({ icon, tip }) => (
                    <Tooltip key={tip} content={tip}>
                      <button className="w-8 h-8 flex items-center justify-center rounded text-[#656c70] hover:bg-[#f2f4f5] hover:text-[#1c1f22] transition-colors">
                        {icon}
                      </button>
                    </Tooltip>
                  ))}
                </div>
              </Card>

              {/* Long content */}
              <Card padding="md">
                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">With longer labels</h4>
                <p className="text-xs text-[#808080] mb-5">Tooltip wraps content at natural word boundaries.</p>
                <div className="flex flex-wrap gap-4 py-2">
                  <Tooltip content="Opens the full trade detail panel in a modal overlay." placement="top">
                    <Button variant="tertiary" size="sm" iconRight={<Eye className="w-3.5 h-3.5" />}>View Details</Button>
                  </Tooltip>
                  <Tooltip content="Permanently removes this record. Cannot be undone." placement="top">
                    <Button variant="destructive" size="sm" iconLeft={<Trash2 className="w-3.5 h-3.5" />}>Delete</Button>
                  </Tooltip>
                </div>
              </Card>

            </div>
          </Section>

          {/* ════════ BREADCRUMB ════════ */}
          <Section id="breadcrumb" title="Breadcrumb" subtitle="Path navigation showing the user's location within the app hierarchy.">
            <Card padding="md">
              <div className="space-y-4">
                <Breadcrumb items={[
                  { label: "Home",      href: "#" },
                  { label: "Portfolio", href: "#" },
                  { label: "Equities",  href: "#" },
                  { label: "AAPL" },
                ]} />
                <Breadcrumb items={[
                  { label: "Dashboard" },
                  { label: "Reports" },
                  { label: "Q1 2025" },
                ]} />
              </div>
            </Card>
          </Section>

          {/* ════════ PROGRESS BAR ════════ */}
          <Section id="progress-bar" title="Progress Bar" subtitle="Horizontal indicator for completion rates and thresholds.">
            <Card padding="md">
              <div className="space-y-4">
                <ProgressBar value={92} variant="navy"    label="AUM Target"       showValue />
                <ProgressBar value={64} variant="teal"    label="Trades Processed" showValue />
                <ProgressBar value={38} variant="orange"  label="Manual Reviews"   showValue />
                <ProgressBar value={15} variant="error"   label="Failures"         showValue />
                <ProgressBar value={55} variant="warning" label="Pending STP"      showValue />
              </div>
            </Card>
          </Section>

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

          {/* ════════ TABS ════════ */}
          <Section id="tabs" title="Tabs" subtitle="Underline and pill variants for switching between views.">
            <div className="space-y-6">
              <Card padding="md">
                <CardHeader><CardTitle>Underline</CardTitle></CardHeader>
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
                <CardHeader><CardTitle>Pill</CardTitle></CardHeader>
                <CardBody>
                  <Tabs
                    variant="pill"
                    tabs={[
                      { id: "all",    label: "All",          content: <div className="pt-4 text-sm text-[#666666]">All transactions across all accounts.</div> },
                      { id: "equity", label: "Equity",       content: <div className="pt-4 text-sm text-[#666666]">Equity positions only.</div> },
                      { id: "fi",     label: "Fixed Income",  content: <div className="pt-4 text-sm text-[#666666]">Fixed income instruments.</div> },
                    ]}
                  />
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

          {/* ════════ MODAL ════════ */}
          <Section id="modal" title="Modal" subtitle="Overlay dialog for focused tasks and confirmations.">
            <Card padding="md">
              <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Modal dialog</h4>
              <Button onClick={() => setModalOpen(true)} iconLeft={<Plus className="w-4 h-4" />}>
                Open Modal
              </Button>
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

          {/* ════════ DATA DISPLAY ════════ */}
          <Section id="data" title="Data Display" subtitle="Stat tiles for key metrics.">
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
