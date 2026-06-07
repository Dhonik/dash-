"use client";

import { useTheme } from "next-themes";
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell } from "recharts";
import { Card } from "@/components/ui/card";
import { Registration } from "@/lib/types";
import { subDays, startOfDay, format, differenceInDays, addDays } from "date-fns";

export function AnalyticsCharts({ registrations }: { registrations: Registration[] }) {
  const { theme } = useTheme();

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [statusDuration, setStatusDuration] = useState("7");

  const filteredRegistrations = registrations.filter((reg) => {
    // Status
    if (statusFilter !== "All") {
      if (reg.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
    }

    // Date Filter
    if (startDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      if (new Date(reg.timestamp) < start) return false;
    }
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      if (new Date(reg.timestamp) > end) return false;
    }

    return true;
  });

  const getDynamicDailyStats = () => {
    let startD = subDays(new Date(), 29);
    let endD = new Date();

    if (startDate) {
      startD = new Date(startDate);
      startD.setHours(0, 0, 0, 0);
    }
    if (endDate) {
      endD = new Date(endDate);
      endD.setHours(23, 59, 59, 999);
    }

    const daysDiff = differenceInDays(endD, startD) + 1;
    const actualDays = Math.max(1, Math.min(daysDiff, 365));

    return Array.from({ length: actualDays }, (_, i) => {
      const date = addDays(startD, i);
      const dayStart = startOfDay(date);
      const dayEnd = new Date(dayStart.getTime() + 86_400_000);
      const dayRegs = filteredRegistrations.filter(r => {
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
  };

  const filterControls = (
    <div className="flex flex-wrap items-center gap-2 mb-2 w-full">
      <div className="flex items-center gap-1.5">
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border border-slate-200 rounded-md px-2 py-1 text-[13px] text-slate-700 outline-none hover:bg-slate-50 focus:ring-1 focus:ring-purple-500/50"
        />
        <span className="text-[12px] text-slate-400 font-medium">to</span>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border border-slate-200 rounded-md px-2 py-1 text-[13px] text-slate-700 outline-none hover:bg-slate-50 focus:ring-1 focus:ring-purple-500/50"
        />
        {(startDate || endDate) && (
          <button
            onClick={() => {
              setStartDate("");
              setEndDate("");
            }}
            className="text-[11px] font-medium text-rose-500 hover:text-rose-600 px-1 py-0.5 hover:bg-rose-50 rounded transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      <div className="relative">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="appearance-none border border-slate-200 rounded-md px-3 py-1.5 pr-8 text-[13px] font-medium text-slate-700 outline-none bg-white hover:bg-slate-50 cursor-pointer"
        >
          <option value="All">All Statuses</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
          <option value="hold">Hold</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
          <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
        </div>
      </div>
    </div>
  );

  const data = getDynamicDailyStats();

  const totalApproved = filteredRegistrations.filter(r => r.status === "approved").length;
  const totalPending = filteredRegistrations.filter(r => r.status === "pending").length;
  const totalRejected = filteredRegistrations.filter(r => r.status === "rejected").length;
  const totalHold = filteredRegistrations.filter(r => r.status === "hold").length;

  const pieData = [
    { name: "Approved", value: totalApproved, color: "#10b981" },
    { name: "Pending", value: totalPending, color: "#f59e0b" },
    { name: "Rejected", value: totalRejected, color: "#ef4444" },
    { name: "On Hold", value: totalHold, color: "#6366f1" },
  ].filter(p => p.value > 0);

  if (pieData.length === 0) {
    pieData.push({ name: "No Registrations", value: 1, color: "#e2e8f0" });
  }

  const textColor = theme === "dark" ? "#a1a1aa" : "#71717a";
  const gridColor = theme === "dark" ? "#27272a" : "#e4e4e7";
  const tooltipBg = theme === "dark" ? "#18181b" : "#ffffff";
  const tooltipBorder = theme === "dark" ? "#27272a" : "#e4e4e7";

  const totalClosed = totalApproved + totalRejected + totalHold + totalPending;

  return (
    <div className="space-y-6">
      {filterControls}
      <Card className="p-6 bg-white border border-slate-200 shadow-sm rounded-2xl">
        <h3 className="text-lg font-semibold mb-6 text-slate-800">Registration Trend{startDate || endDate ? '' : ' (Last 30 Days)'}</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="date" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '8px' }}
                itemStyle={{ color: theme === 'dark' ? '#fafafa' : '#18181b' }}
              />
              <Area type="monotone" dataKey="count" stroke="#6366f1" fillOpacity={1} fill="url(#colorTotal)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-white border border-slate-200 shadow-sm rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Status Breakdown</h3>
            <select
              value={statusDuration}
              onChange={(e) => setStatusDuration(e.target.value)}
              className="border border-slate-200 rounded-md px-2 py-1 text-[13px] font-medium text-slate-700 outline-none hover:bg-slate-50 focus:ring-1 focus:ring-purple-500/50 bg-white cursor-pointer"
            >
              <option value="7">Last 7 Days</option>
              <option value="15">Last 15 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="all">All Days</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={statusDuration === "all" ? data : data.slice(-parseInt(statusDuration, 10))}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="date" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '8px' }}
                  cursor={{ fill: theme === 'dark' ? '#27272a' : '#f4f4f5' }}
                />
                <Legend />
                <Bar dataKey="approved" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} />
                <Bar dataKey="pending" stackId="a" fill="#f59e0b" />
                <Bar dataKey="rejected" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6 bg-white border border-slate-200 shadow-sm rounded-2xl">
          <h3 className="text-lg font-semibold mb-6 text-slate-800">Overall Approval Rate</h3>
          <div className="h-80 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, borderRadius: '8px' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none pb-8">
              <span className="text-4xl font-extrabold text-slate-800">
                {totalClosed > 0 ? Math.round((totalApproved / totalClosed) * 100) : 0}%
              </span>
              <span className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">Approved</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
