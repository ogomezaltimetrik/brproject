/**
 * Broadridge Design System — Icon Registry
 *
 * Single source of truth for all approved icons.
 * Always import icons from here, never directly from "lucide-react".
 *
 * Usage:
 *   import { IconSearch, IconBell } from "@/components/ds/icons";
 *
 * To add a new icon: import it from lucide-react below and re-export
 * it with the Icon* prefix to make it instantly identifiable.
 */

export {
  /* ── Navigation & UI ─────────────────────────────────── */
  Search          as IconSearch,
  Bell            as IconBell,
  Settings        as IconSettings,
  Menu            as IconMenu,
  X               as IconClose,
  ChevronDown     as IconChevronDown,
  ChevronUp       as IconChevronUp,
  ChevronLeft     as IconChevronLeft,
  ChevronRight    as IconChevronRight,
  ArrowLeft       as IconArrowLeft,
  ArrowRight      as IconArrowRight,
  ArrowUp         as IconArrowUp,
  ArrowDown       as IconArrowDown,
  ExternalLink    as IconExternalLink,
  MoreHorizontal  as IconMoreHorizontal,
  MoreVertical    as IconMoreVertical,

  /* ── Actions ─────────────────────────────────────────── */
  Plus            as IconPlus,
  Minus           as IconMinus,
  Edit2           as IconEdit,
  Trash2          as IconDelete,
  Download        as IconDownload,
  Upload          as IconUpload,
  Copy            as IconCopy,
  Filter          as IconFilter,
  RefreshCw       as IconRefresh,
  ZoomIn          as IconZoomIn,
  ZoomOut         as IconZoomOut,

  /* ── Status & Feedback ───────────────────────────────── */
  CheckCircle     as IconSuccess,
  XCircle         as IconError,
  AlertTriangle   as IconWarning,
  Info            as IconInfo,
  AlertCircle     as IconAlert,
  Check           as IconCheck,
  Loader2         as IconLoader,

  /* ── Data & Finance ──────────────────────────────────── */
  TrendingUp      as IconTrendingUp,
  TrendingDown    as IconTrendingDown,
  BarChart2       as IconBarChart,
  BarChart3       as IconBarChartGrouped,
  LineChart       as IconLineChart,
  PieChart        as IconPieChart,
  Activity        as IconActivity,
  DollarSign      as IconDollar,
  Percent         as IconPercent,
  Calculator      as IconCalculator,
  Wallet          as IconWallet,
  CreditCard      as IconCreditCard,
  Landmark        as IconBank,
  ArrowUpDown     as IconSort,

  /* ── Documents & Data ────────────────────────────────── */
  FileText        as IconFile,
  File            as IconFileBlank,
  FilePlus        as IconFileNew,
  FileCheck       as IconFileApproved,
  FolderOpen      as IconFolder,
  Table2          as IconTable,
  List            as IconList,
  LayoutGrid      as IconGrid,
  Database        as IconDatabase,
  Paperclip       as IconAttachment,

  /* ── Communication ───────────────────────────────────── */
  Mail            as IconMail,
  MessageSquare   as IconMessage,
  Phone           as IconPhone,

  /* ── People & Identity ───────────────────────────────── */
  User            as IconUser,
  Users           as IconUsers,
  UserPlus        as IconUserAdd,
  Building2       as IconBuilding,
  Briefcase       as IconBriefcase,

  /* ── Security & Access ───────────────────────────────── */
  Shield          as IconShield,
  Lock            as IconLock,
  Unlock          as IconUnlock,
  Eye             as IconEye,
  EyeOff          as IconEyeOff,
  Key             as IconKey,

  /* ── Time & Calendar ─────────────────────────────────── */
  Calendar        as IconCalendar,
  Clock           as IconClock,
  Timer           as IconTimer,

  /* ── Misc ─────────────────────────────────────────────── */
  Star            as IconStar,
  Bookmark        as IconBookmark,
  Tag             as IconTag,
  Globe           as IconGlobe,
  HelpCircle      as IconHelp,
  LogOut          as IconLogOut,
  Sun             as IconLight,
  Moon            as IconDark,
} from "lucide-react";

export type { LucideProps as IconProps } from "lucide-react";
