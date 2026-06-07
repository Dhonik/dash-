export type RegistrationStatus = "pending" | "approved" | "rejected" | "hold";

export type UserRole = "super_admin" | "admission_officer" | "staff";

export interface Registration {
  id: string;
  applicationNumber: string;
  name: string;
  email: string;
  mobile: string;
  timestamp: string;
  status: RegistrationStatus;
  course?: string;
  department?: string;
  notes?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  photoURL?: string;
}

export interface Notification {
  id: string;
  type: "new_registration" | "approved" | "rejected" | "updated" | "system";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  registrationId?: string;
}

export interface DailyStats {
  date: string;
  count: number;
  approved: number;
  rejected: number;
  pending: number;
}

export interface StatsOverview {
  total: number;
  today: number;
  weekly: number;
  monthly: number;
  pending: number;
  approved: number;
  rejected: number;
  hold: number;
  todayTrend: number;
  weeklyTrend: number;
  monthlyTrend: number;
  approvalRate: number;
}

export interface TableFilters {
  search: string;
  status: RegistrationStatus | "all";
  dateFrom: string;
  dateTo: string;
  sortBy: keyof Registration;
  sortOrder: "asc" | "desc";
  page: number;
  pageSize: number;
}

export interface ActivityLog {
  id: string;
  action: string;
  performedBy: string;
  timestamp: string;
  details?: string;
}
