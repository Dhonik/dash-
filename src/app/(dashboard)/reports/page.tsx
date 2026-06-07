"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar, Filter } from "lucide-react";

export default function ReportsPage() {
  const reports = [
    { name: "Daily Admissions Summary", desc: "Overview of applications received today", type: "PDF" },
    { name: "Weekly Status Report", desc: "Breakdown of approved vs rejected applications", type: "Excel" },
    { name: "Department Wise Analytics", desc: "Registration counts by engineering, management etc.", type: "CSV" },
    { name: "Pending Review List", desc: "All applications currently awaiting officer review", type: "Excel" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground mt-2">
            Generate and export custom admission reports.
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="bg-background">
            <Calendar className="h-4 w-4 mr-2" /> Date Range
          </Button>
          <Button variant="outline" className="bg-background">
            <Filter className="h-4 w-4 mr-2" /> Filters
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            Generate Custom
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <Card key={report.name} className="glass-card p-6 flex items-start gap-4 hover:shadow-lg transition-all group cursor-pointer">
            <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl group-hover:scale-110 transition-transform">
              <FileText className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{report.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{report.desc}</p>
              <div className="mt-4 flex items-center gap-3">
                <Button variant="outline" size="sm" className="h-8">
                  <Download className="h-3 w-3 mr-2" /> Export {report.type}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
