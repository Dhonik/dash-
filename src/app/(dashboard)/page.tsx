"use client";

import { useState, useEffect } from "react";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { DashboardTable } from "@/components/dashboard/DashboardTable";
import { MOCK_REGISTRATIONS } from "@/lib/mock-data";
import { Registration } from "@/lib/types";

export default function DashboardPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loadingSheet, setLoadingSheet] = useState(true);
  const [sheetError, setSheetError] = useState("");

  useEffect(() => {
    async function fetchSheetData() {
      setLoadingSheet(true);
      setSheetError("");
      try {
        const res = await fetch("/api/registrations");
        if (!res.ok) throw new Error("Failed to fetch from Google Sheet Web App");
        const json = await res.json();
        
        if (Array.isArray(json)) {
          let parsed: Registration[] = [];
          if (json.length > 0 && Array.isArray(json[0])) {
            // Array of arrays format (first row is header)
            const headers = (json[0] as string[]).map(h => h.toLowerCase().trim());
            const rows = json.slice(1);
            parsed = rows.map((row: any, idx) => {
              const getVal = (names: string[]) => {
                const colIdx = headers.findIndex(h => names.some(n => h.includes(n)));
                return colIdx !== -1 ? String(row[colIdx] || "") : "";
              };
              
              const name = getVal(["name", "student", "applicant"]);
              const email = getVal(["email", "mail"]);
              const mobile = getVal(["mobile", "phone", "contact", "number"]);
              const course = getVal(["course", "program", "qualification", "class"]);
              const department = getVal(["dept", "department"]);
              const statusVal = getVal(["status"]).toLowerCase() || "pending";
              const appNum = getVal(["app", "number", "id", "ticket", "application"]) || `RGU-${new Date().getFullYear()}-${100000 + idx}`;
              const timestampVal = getVal(["time", "date", "registered", "submitted"]) || new Date().toISOString();
              
              return {
                id: `sheet-${idx}`,
                applicationNumber: appNum,
                name: name || "Unknown Student",
                email: email || "no-email@rgu.edu",
                mobile: mobile || "",
                timestamp: new Date(timestampVal).toISOString(),
                status: ["pending", "approved", "rejected", "hold"].includes(statusVal) ? (statusVal as any) : "pending",
                course: course || "General",
                department: department || "General",
                updatedAt: new Date().toISOString(),
                updatedBy: "Google Sheet",
              };
            });
          } else {
            // Array of objects format
            parsed = json.map((item: any, idx) => {
              const getVal = (keys: string[]) => {
                const key = Object.keys(item).find(k => keys.some(n => k.toLowerCase().includes(n)));
                return key ? String(item[key] || "") : "";
              };
              
              const name = getVal(["name", "student", "applicant"]);
              const email = getVal(["email", "mail"]);
              const mobile = getVal(["mobile", "phone", "contact", "number"]);
              const course = getVal(["course", "program", "qualification", "class"]);
              const department = getVal(["dept", "department"]);
              const statusVal = getVal(["status"]).toLowerCase() || "pending";
              const appNum = getVal(["app", "number", "id", "ticket", "application"]) || `RGU-${new Date().getFullYear()}-${100000 + idx}`;
              const timestampVal = getVal(["time", "date", "registered", "submitted"]) || new Date().toISOString();
              
              return {
                id: `sheet-${idx}`,
                applicationNumber: appNum,
                name: name || "Unknown Student",
                email: email || "no-email@rgu.edu",
                mobile: mobile || "",
                timestamp: new Date(timestampVal).toISOString(),
                status: ["pending", "approved", "rejected", "hold"].includes(statusVal) ? (statusVal as any) : "pending",
                course: course || "General",
                department: department || "General",
                updatedAt: new Date().toISOString(),
                updatedBy: "Google Sheet",
              };
            });
          }
          
          if (parsed.length > 0) {
            setRegistrations(parsed);
          }
        }
      } catch (err: any) {
        console.error("Error fetching Google Sheet data:", err);
        setSheetError("Google Sheet Web App responded with an error. Falling back to mock data.");
        setRegistrations(MOCK_REGISTRATIONS);
      } finally {
        setLoadingSheet(false);
      }
    }

    fetchSheetData();
  }, []);

  // Compute stats dynamically
  const now = new Date();
  
  const total = registrations.length;
  
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const today = registrations.filter(r => new Date(r.timestamp) >= todayStart).length;
  
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const weekly = registrations.filter(r => new Date(r.timestamp) >= sevenDaysAgo).length;
  
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const monthly = registrations.filter(r => new Date(r.timestamp) >= thirtyDaysAgo).length;
  
  const pending = registrations.filter(r => r.status === "pending").length;
  const approved = registrations.filter(r => r.status === "approved").length;

  const dynamicStats = {
    total,
    today,
    weekly,
    monthly,
    pending,
    approved
  };

  return (
    <div className="space-y-4">
      <StatsCards stats={dynamicStats} loading={loadingSheet} />

      <div>
        <h2 className="text-base font-bold text-slate-900 mt-2 mb-[-1rem]">Recent Registrations</h2>
        <DashboardTable 
          registrations={registrations} 
          setRegistrations={setRegistrations}
          loadingSheet={loadingSheet}
          sheetError={sheetError}
        />
      </div>
    </div>
  );
}
