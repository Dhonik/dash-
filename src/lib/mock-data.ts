import { Registration, Notification, DailyStats, StatsOverview } from "./types";
import { subDays, subHours, format, startOfDay } from "date-fns";

const now = new Date();

const NAMES = [
  "Arjun Krishnamurthy","Priya Venkatesh","Rahul Subramaniam","Sneha Balakrishnan",
  "Karthik Rajan","Deepa Murugan","Vijay Anand","Lakshmi Narayanan","Arun Kumar",
  "Meena Sundaram","Surya Prakash","Kavitha Shankar","Dinesh Chandrasekaran",
  "Anitha Ramachandran","Manoj Thiruvenkatam","Pooja Srinivasan","Naveen Mohan",
  "Rekha Gopalakrishnan","Santhosh Pillai","Divya Menon","Harish Natarajan",
  "Swathi Krishnaswamy","Praveen Rajendran","Nithya Kumaran","Ganesh Suresh",
  "Yamini Venkatesan","Balaji Muthukrishnan","Chitra Annamalai","Ravi Sankar",
  "Saranya Raghunathan","Vinoth Kumar","Indhu Malarvannan","Suresh Babu",
  "Pavithra Duraipandian","Muthuraman Periyasamy","Gowri Vasudevan",
  "Elavarasan Thangapandi","Hemalatha Govindarajan","Jeyaraj Murugesan",
  "Kalaiselvi Duraisamy","Logeshwaran Mariappan","Malathi Ramasamy",
  "Nandakumar Subramanian","Oviya Pandian","Parimala Senthilkumar",
  "Qaleel Ahamed","Rathika Selvakumar","Sai Prashanth","Tamilarasan Velu",
  "Uma Maheshwari"
];

const COURSES = [
  "B.Tech Computer Science","B.Tech AI & ML","B.Tech Electronics",
  "B.Tech Mechanical","MBA","MCA","BCA","B.Sc Data Science","B.Com","BBA",
];

const STATUSES: Array<Registration["status"]> = ["pending","approved","rejected","hold"];
const STATUS_WEIGHTS = [0.35, 0.45, 0.12, 0.08];

function weightedStatus(): Registration["status"] {
  const r = Math.random();
  let acc = 0;
  for (let i = 0; i < STATUSES.length; i++) {
    acc += STATUS_WEIGHTS[i];
    if (r < acc) return STATUSES[i];
  }
  return "pending";
}

function randomPhone(): string {
  const prefixes = ["98","97","96","95","94","93","92","91","90","87","86","85","84","83","82","81","80","79","78","77","76","75","74","73","70"];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const rest = Math.floor(10000000 + Math.random() * 89999999);
  return `${prefix}${rest}`;
}

function randomEmail(name: string): string {
  const parts = name.toLowerCase().replace(/[^a-z ]/g, "").split(" ");
  const domain = ["gmail.com","yahoo.com","outlook.com","hotmail.com"][Math.floor(Math.random()*4)];
  return `${parts[0]}.${parts[parts.length-1]}${Math.floor(10+Math.random()*90)}@${domain}`;
}

export const MOCK_REGISTRATIONS: Registration[] = Array.from({ length: 150 }, (_, i) => {
  const name = NAMES[i % NAMES.length] + (i >= NAMES.length ? ` ${Math.floor(i / NAMES.length) + 1}` : "");
  const daysAgo = Math.floor(Math.random() * 60);
  const hoursAgo = Math.floor(Math.random() * 24);
  const timestamp = subHours(subDays(now, daysAgo), hoursAgo).toISOString();
  const year = new Date(timestamp).getFullYear();
  const appNum = `RGU-${year}-${String(100000 + i).padStart(6, "0")}`;

  return {
    id: `reg-${String(i + 1).padStart(4, "0")}`,
    applicationNumber: appNum,
    name,
    email: randomEmail(name),
    mobile: randomPhone(),
    timestamp,
    status: weightedStatus(),
    course: COURSES[i % COURSES.length],
    department: ["Engineering","Management","Science","Commerce"][i % 4],
    updatedAt: subHours(new Date(timestamp), -Math.floor(Math.random()*5)).toISOString(),
    updatedBy: "Admin",
  };
}).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

export function getMockStats(): StatsOverview {
  const todayStart = startOfDay(now);
  const weekAgo = subDays(now, 7);
  const monthAgo = subDays(now, 30);
  const prevWeekAgo = subDays(now, 14);
  const prevMonthAgo = subDays(now, 60);

  const total = MOCK_REGISTRATIONS.length;
  const today = MOCK_REGISTRATIONS.filter(r => new Date(r.timestamp) >= todayStart).length;
  const weekly = MOCK_REGISTRATIONS.filter(r => new Date(r.timestamp) >= weekAgo).length;
  const monthly = MOCK_REGISTRATIONS.filter(r => new Date(r.timestamp) >= monthAgo).length;
  const prevWeekly = MOCK_REGISTRATIONS.filter(r => {
    const d = new Date(r.timestamp);
    return d >= prevWeekAgo && d < weekAgo;
  }).length;
  const prevMonthly = MOCK_REGISTRATIONS.filter(r => {
    const d = new Date(r.timestamp);
    return d >= prevMonthAgo && d < monthAgo;
  }).length;

  const pending = MOCK_REGISTRATIONS.filter(r => r.status === "pending").length;
  const approved = MOCK_REGISTRATIONS.filter(r => r.status === "approved").length;
  const rejected = MOCK_REGISTRATIONS.filter(r => r.status === "rejected").length;
  const hold = MOCK_REGISTRATIONS.filter(r => r.status === "hold").length;

  return {
    total, today, weekly, monthly, pending, approved, rejected, hold,
    todayTrend: 12.5,
    weeklyTrend: prevWeekly > 0 ? Math.round(((weekly - prevWeekly) / prevWeekly) * 100) : 0,
    monthlyTrend: prevMonthly > 0 ? Math.round(((monthly - prevMonthly) / prevMonthly) * 100) : 0,
    approvalRate: total > 0 ? Math.round((approved / total) * 100) : 0,
  };
}

export function getDailyStats(days = 30): DailyStats[] {
  return Array.from({ length: days }, (_, i) => {
    const date = subDays(now, days - 1 - i);
    const dateStr = format(date, "yyyy-MM-dd");
    const dayStart = startOfDay(date);
    const dayEnd = new Date(dayStart.getTime() + 86_400_000);
    const dayRegs = MOCK_REGISTRATIONS.filter(r => {
      const d = new Date(r.timestamp);
      return d >= dayStart && d < dayEnd;
    });
    return {
      date: format(date, "dd MMM"),
      count: dayRegs.length,
      approved: dayRegs.filter(r => r.status === "approved").length,
      rejected: dayRegs.filter(r => r.status === "rejected").length,
      pending: dayRegs.filter(r => r.status === "pending").length,
    };
  });
}

export function getHourlyStats(): Array<{ hour: string; count: number }> {
  return Array.from({ length: 24 }, (_, h) => ({
    hour: `${String(h).padStart(2, "0")}:00`,
    count: MOCK_REGISTRATIONS.filter(r => new Date(r.timestamp).getHours() === h).length,
  }));
}

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "n1", type: "new_registration", title: "New Registration", message: "Arjun Krishnamurthy submitted application RGU-2024-100001", timestamp: subHours(now, 0.5).toISOString(), read: false, registrationId: "reg-0001" },
  { id: "n2", type: "approved", title: "Application Approved", message: "Application RGU-2024-100003 has been approved", timestamp: subHours(now, 1).toISOString(), read: false, registrationId: "reg-0003" },
  { id: "n3", type: "new_registration", title: "New Registration", message: "Priya Venkatesh submitted application RGU-2024-100002", timestamp: subHours(now, 2).toISOString(), read: true, registrationId: "reg-0002" },
  { id: "n4", type: "rejected", title: "Application Rejected", message: "Application RGU-2024-100010 has been rejected", timestamp: subHours(now, 3).toISOString(), read: true, registrationId: "reg-0010" },
  { id: "n5", type: "system", title: "System Update", message: "Google Sheets sync completed successfully", timestamp: subHours(now, 4).toISOString(), read: true },
  { id: "n6", type: "new_registration", title: "New Registration", message: "Rahul Subramaniam submitted application RGU-2024-100004", timestamp: subHours(now, 5).toISOString(), read: true, registrationId: "reg-0004" },
];
