import {
  LayoutDashboard,
  Users,
  BarChart3,
  FileText,
  Bell,
  Settings,
  UserCog,
  LogOut,
} from "lucide-react";

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
] as const;

export const STATUS_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "hold", label: "On Hold" },
] as const;

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

export const COURSES = [
  "B.Tech Computer Science",
  "B.Tech AI & ML",
  "B.Tech Electronics",
  "B.Tech Mechanical",
  "MBA",
  "MCA",
  "BCA",
  "B.Sc Data Science",
  "B.Com",
  "BBA",
] as const;

export const DEPARTMENTS = [
  "Engineering",
  "Management",
  "Science",
  "Commerce",
  "Arts",
] as const;

export const ROLE_LABELS: Record<string, string> = {
  super_admin: "Super Admin",
  admission_officer: "Admission Officer",
  staff: "Staff Member",
};

export const ROLE_COLORS: Record<string, string> = {
  super_admin: "text-purple-400 bg-purple-500/10",
  admission_officer: "text-blue-400 bg-blue-500/10",
  staff: "text-green-400 bg-green-500/10",
};

export const LOGOUT_ICON = LogOut;

export const GOOGLE_SHEETS_RANGE = "Sheet1!A2:F";

export const AUTO_REFRESH_INTERVAL = 30_000; // 30 seconds

export const DEMO_CREDENTIALS = {
  email: "admin@rathiamglobal.edu",
  password: "RGU@2024",
};
