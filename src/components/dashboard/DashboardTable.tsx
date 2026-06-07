"use client";

import { useState, useEffect } from "react";
import { MOCK_REGISTRATIONS } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Download, Eye, CheckCircle2, XCircle, Trash2 } from "lucide-react";
import { getStatusColor } from "@/lib/utils";

import { DetailModal } from "@/components/registrations/DetailModal";
import { Registration } from "@/lib/types";

export function DashboardTable({
  registrations,
  setRegistrations,
  loadingSheet,
  sheetError
}: {
  registrations: Registration[];
  setRegistrations: React.Dispatch<React.SetStateAction<Registration[]>>;
  loadingSheet: boolean;
  sheetError: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || (loadingSheet && registrations.length === 0)) {
    return (
      <Card className="bg-white border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)] rounded-xl overflow-hidden mt-6 animate-pulse">
        <div className="p-3.5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 h-[58px]" />
        <div className="p-5 space-y-4">
          <div className="h-6 bg-slate-100 rounded w-full" />
          <div className="h-6 bg-slate-100 rounded w-full" />
          <div className="h-6 bg-slate-100 rounded w-full" />
          <div className="h-6 bg-slate-100 rounded w-full" />
          <div className="h-6 bg-slate-100 rounded w-full" />
        </div>
      </Card>
    );
  }

  const handleStatusChange = async (applicationNumber: string, newStatus: any) => {
    // Optimistically update UI based on applicationNumber
    setRegistrations(prev =>
      prev.map(r => r.applicationNumber === applicationNumber ? { ...r, status: newStatus, updatedAt: new Date().toISOString() } : r)
    );
    setSelectedReg(prev => prev && prev.applicationNumber === applicationNumber ? { ...prev, status: newStatus, updatedAt: new Date().toISOString() } : prev);
    try {
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationNumber, status: newStatus })
      });
      if (!res.ok) {
        console.error('Failed to update status on server');
      }
    } catch (e) {
      console.error('Error updating status:', e);
    }
  };

  const handleRemove = (id: string) => {
    setRegistrations(prev => prev.filter(r => r.id !== id));
  };

  // Filter registrations
  const filteredData = registrations.filter((reg) => {
    // 1. Search Query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchSearch =
        reg.name.toLowerCase().includes(query) ||
        reg.email.toLowerCase().includes(query) ||
        reg.applicationNumber.toLowerCase().includes(query) ||
        (reg.course && reg.course.toLowerCase().includes(query)) ||
        (reg.department && reg.department.toLowerCase().includes(query));
      if (!matchSearch) return false;
    }

    // 2. Status
    if (statusFilter !== "All") {
      if (reg.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
    }

    // 3. Date Filter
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

  const itemsPerPage = 8;
  const pageCount = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const displayedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);


  return (
    <Card className="bg-white border border-slate-200 shadow-[0_2px_4px_rgba(0,0,0,0.02)] rounded-xl overflow-hidden mt-6">
      {sheetError && (
        <div className="bg-amber-50 border-b border-amber-100 px-4 py-2.5 text-xs text-amber-800 flex items-center justify-between">
          <span>{sheetError}</span>
          <span className="text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded font-mono font-bold">Mock Data</span>
        </div>
      )}
      {loadingSheet && (
        <div className="bg-indigo-50/70 border-b border-indigo-100 px-4 py-2.5 text-xs text-indigo-800 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-ping" />
          <span>Syncing data with live Google Sheet...</span>
        </div>
      )}
      <div className="p-3.5 border-b border-slate-100 flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center bg-white">
        <div className="relative w-full sm:w-[240px] md:w-[280px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-[14px] w-[14px] text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, ID, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-md px-9 py-2 text-[13px] text-slate-900 outline-none focus:ring-1 focus:ring-purple-500/50 transition-colors placeholder:text-slate-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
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
          <Button variant="outline" className="h-[30px] text-[13px] font-medium border-slate-200 text-slate-700 hover:bg-slate-50">
            <Download className="h-[14px] w-[14px] mr-1.5" />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="text-[11px] text-slate-500 uppercase bg-slate-50/80 font-bold tracking-[0.05em] border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">App No</th>
              <th className="px-5 py-3">Student</th>
              <th className="px-5 py-3">Department</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Registered</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {displayedData.map((reg) => (
              <tr key={reg.id} className="hover:bg-slate-50/80 transition-colors bg-white group">
                <td className="px-5 py-3.5 font-medium text-[13px] text-slate-600">{reg.applicationNumber}</td>
                <td className="px-5 py-3.5">
                  <div className="font-semibold text-[13px] text-slate-900">{reg.name}</div>
                  <div className="text-[12px] text-slate-500 mt-0.5">{reg.email}</div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="font-medium text-[13px] text-slate-700">{reg.department}</div>
                  <div className="text-[12px] text-slate-500 mt-0.5">{reg.course}</div>
                </td>
                <td className="px-5 py-3.5">
                  <Badge variant={getStatusColor(reg.status) as any} className="capitalize font-semibold px-2 py-0.5 rounded-md text-[11px] shadow-sm border-0">
                    <span className="w-[5px] h-[5px] rounded-full bg-current mr-1.5 inline-block" />
                    {reg.status}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-slate-500 text-[13px]">
                  {formatDate(reg.timestamp)}
                </td>
                <td className="px-5 py-3.5 text-right opacity-80 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => setSelectedReg(reg)}
                      className="flex items-center text-purple-600 hover:text-purple-700 text-[12px] font-bold mr-3 px-2 py-1 rounded hover:bg-purple-50 transition-colors"
                    >
                      <Eye className="h-3 w-3 mr-1" strokeWidth={3} /> View
                    </button>
                    <button
                      onClick={() => handleStatusChange(reg.applicationNumber, "approved")}
                      className="text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 p-1.5 rounded-md transition-colors"
                      title="Approve"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleStatusChange(reg.applicationNumber, "rejected")}
                      className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 p-1.5 rounded-md transition-colors"
                      title="Reject"
                    >
                      <XCircle className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleRemove(reg.id)}
                      className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 p-1.5 rounded-md transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-slate-400 text-sm">
                  No registrations found matching the filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-3.5 border-t border-slate-100 flex items-center justify-between bg-slate-50/50 text-[13px] text-slate-500">
        <span className="font-medium">
          Showing {filteredData.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-{Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} records
        </span>
        <div className="flex gap-1 items-center">
          <button
            className="w-7 h-7 rounded-md flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-50 font-medium shadow-sm disabled:opacity-50"
            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
          >
            &lt;
          </button>
          {Array.from({ length: Math.min(pageCount, 5) }).map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                className={`w-7 h-7 rounded-md flex items-center justify-center ${currentPage === pageNum ? 'bg-purple-600 text-white' : 'bg-white border border-slate-200 hover:bg-slate-50'} font-medium shadow-sm`}
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </button>
            );
          })}
          {pageCount > 5 && <span className="w-7 h-7 flex items-center justify-center text-slate-400">...</span>}
          <button
            className="w-7 h-7 rounded-md flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-50 font-medium shadow-sm disabled:opacity-50"
            onClick={() => setCurrentPage(p => Math.min(p + 1, pageCount))}
            disabled={currentPage === pageCount}
          >
            &gt;
          </button>
        </div>
      </div>
      {selectedReg && (
        <DetailModal
          registration={selectedReg}
          onClose={() => setSelectedReg(null)}
          onStatusChange={(status) => handleStatusChange(selectedReg.applicationNumber, status)}
        />
      )}
    </Card>
  );
}
