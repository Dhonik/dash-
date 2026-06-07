"use client";

import { useState, useEffect } from "react";
import { AnalyticsCharts } from "@/components/analytics/AnalyticsCharts";
import { Registration } from "@/lib/types";
import { Card } from "@/components/ui/card";

export default function AnalyticsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLiveRegistrations() {
      try {
        const res = await fetch("/api/registrations");
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json)) {
            // Re-use same parser logic or map keys
            let parsed: Registration[] = [];
            if (json.length > 0 && Array.isArray(json[0])) {
              const headers = (json[0] as string[]).map(h => h.toLowerCase().trim());
              const rows = json.slice(1);
              parsed = rows.map((row: any, idx) => {
                const getVal = (names: string[]) => {
                  const colIdx = headers.findIndex(h => names.some(n => h.includes(n)));
                  return colIdx !== -1 ? String(row[colIdx] || "") : "";
                };
                return {
                  id: `sheet-${idx}`,
                  applicationNumber: getVal(["app", "number", "id", "ticket", "application"]),
                  name: getVal(["name", "student", "applicant"]),
                  email: getVal(["email", "mail"]),
                  mobile: getVal(["mobile", "phone", "contact", "number"]),
                  timestamp: new Date(getVal(["time", "date", "registered", "submitted"])).toISOString(),
                  status: (getVal(["status"]).toLowerCase() || "pending") as any,
                  course: getVal(["course", "program", "qualification", "class"]),
                  department: getVal(["dept", "department"]) || "General",
                  updatedAt: new Date().toISOString(),
                  updatedBy: "Google Sheet",
                };
              });
            } else {
              parsed = json.map((item: any, idx) => {
                const getVal = (keys: string[]) => {
                  const key = Object.keys(item).find(k => keys.some(n => k.toLowerCase().includes(n)));
                  return key ? String(item[key] || "") : "";
                };
                return {
                  id: `sheet-${idx}`,
                  applicationNumber: getVal(["app", "number", "id", "ticket", "application"]),
                  name: getVal(["name", "student", "applicant"]),
                  email: getVal(["email", "mail"]),
                  mobile: getVal(["mobile", "phone", "contact", "number"]),
                  timestamp: new Date(getVal(["time", "date", "registered", "submitted"])).toISOString(),
                  status: (getVal(["status"]).toLowerCase() || "pending") as any,
                  course: getVal(["course", "program", "qualification", "class"]),
                  department: getVal(["dept", "department"]) || "General",
                  updatedAt: new Date().toISOString(),
                  updatedBy: "Google Sheet",
                };
              });
            }
            setRegistrations(parsed);
          }
        }
      } catch (error) {
        console.error("Error fetching analytics live data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchLiveRegistrations();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Card className="p-6 bg-white border border-slate-200 shadow-sm rounded-2xl animate-pulse h-96" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 bg-white border border-slate-200 shadow-sm rounded-2xl animate-pulse h-96" />
          <Card className="p-6 bg-white border border-slate-200 shadow-sm rounded-2xl animate-pulse h-96" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AnalyticsCharts registrations={registrations} />
    </div>
  );
}
