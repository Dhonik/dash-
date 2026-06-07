"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getMockStats } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import { Users, FileText, CheckCircle, Clock, AlertCircle, TrendingUp, Calendar, CheckSquare } from "lucide-react";

export function StatsCards({ stats: inputStats, loading }: { stats?: any; loading?: boolean }) {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = inputStats || getMockStats();

  const statCards = [
    { title: "Total Registrations", subtitle: "All time", value: stats.total, color: "bg-purple-100", iconColor: "text-purple-600", trend: "+12%", trendColor: "text-emerald-500", icon: Users },
    { title: "Today's Registrations", subtitle: "Last 24 hours", value: stats.today, color: "bg-blue-100", iconColor: "text-blue-600", trend: "+5%", trendColor: "text-emerald-500", icon: FileText },
    { title: "Weekly Registrations", subtitle: "Last 7 days", value: stats.weekly, color: "bg-emerald-100", iconColor: "text-emerald-600", trend: "+18%", trendColor: "text-emerald-500", icon: Calendar },
    { title: "Monthly Registrations", subtitle: "Last 30 days", value: stats.monthly, color: "bg-amber-100", iconColor: "text-amber-600", trend: "+7%", trendColor: "text-emerald-500", icon: TrendingUp },
    { title: "Pending Applications", subtitle: "Needs review", value: stats.pending, color: "bg-red-100", iconColor: "text-red-600", trend: "-3%", trendColor: "text-red-500", icon: Clock },
    { title: "Approved Applications", subtitle: "Successfully admitted", value: stats.approved, color: "bg-teal-100", iconColor: "text-teal-600", trend: "+22%", trendColor: "text-emerald-500", icon: CheckSquare },
  ];

  if (!mounted || loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        {statCards.map((stat) => (
          <Card
            key={stat.title}
            className="p-5 bg-white border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.02)] h-full rounded-2xl animate-pulse flex flex-col justify-between min-h-[110px]"
          >
            <div className="flex justify-between items-start">
              <div className="h-8 w-12 bg-slate-100 rounded" />
              <div className="h-5 w-5 bg-slate-100 rounded" />
            </div>
            <div className="space-y-2 mt-4">
              <div className="h-3 w-20 bg-slate-100 rounded" />
              <div className="h-2 w-12 bg-slate-100 rounded" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
      {statCards.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card
            key={stat.title}
            className="p-5 relative overflow-hidden bg-white border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col h-full rounded-2xl group transition-shadow hover:shadow-md"
          >
            {/* Subtle background blob */}
            <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-[40px] opacity-[0.35] ${stat.color} transition-opacity group-hover:opacity-50`} />

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    {formatNumber(stat.value)}
                  </span>
                  <div className="flex flex-col items-end gap-1">
                    <Icon className={`h-[18px] w-[18px] ${stat.iconColor} opacity-80`} strokeWidth={2.5} />
                    {stat.trend && (
                      <span className={`text-[10px] px-1 py-0.5 rounded font-bold ${stat.trend.startsWith('-')
                          ? 'bg-rose-50 text-rose-600 border border-rose-100'
                          : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                        }`}>
                        {stat.trend}
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="text-[13px] font-semibold text-slate-700 leading-tight mb-0.5">{stat.title}</h3>
                <p className="text-[11px] text-slate-500 font-medium">{stat.subtitle}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
