"use client";

import { useState } from "react";
import { MOCK_REGISTRATIONS } from "@/lib/mock-data";
import { Registration, RegistrationStatus } from "@/lib/types";
import { formatDate, getStatusColor } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Filter, Download, MoreVertical, Eye, CheckCircle, XCircle, Clock } from "lucide-react";
import { DetailModal } from "./DetailModal";

export function DataTable() {
  const [data, setData] = useState<Registration[]>(MOCK_REGISTRATIONS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RegistrationStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredData = data.filter(reg => {
    const matchesSearch = reg.name.toLowerCase().includes(search.toLowerCase()) || 
                          reg.applicationNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || reg.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Card className="glass-card flex flex-col h-[calc(100vh-12rem)]">
      {/* Toolbar */}
      <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row gap-4 justify-between items-center bg-background/50 backdrop-blur-sm rounded-t-xl z-10">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name or app number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-background border border-border rounded-lg px-9 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-background border border-border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="hold">On Hold</option>
          </select>
          
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
          
          <Button variant="default" size="sm" className="bg-indigo-600 hover:bg-indigo-700">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase bg-accent/50 sticky top-0 z-0">
            <tr>
              <th className="px-6 py-4 font-medium">App Number</th>
              <th className="px-6 py-4 font-medium">Applicant</th>
              <th className="px-6 py-4 font-medium">Contact</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {filteredData.map((reg) => (
              <tr key={reg.id} className="hover:bg-accent/30 transition-colors group">
                <td className="px-6 py-4 font-medium text-indigo-600 dark:text-indigo-400">
                  {reg.applicationNumber}
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-foreground">{reg.name}</div>
                  <div className="text-xs text-muted-foreground">{reg.course}</div>
                </td>
                <td className="px-6 py-4">
                  <div>{reg.email}</div>
                  <div className="text-xs text-muted-foreground">{reg.mobile}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                  {formatDate(reg.timestamp)}
                </td>
                <td className="px-6 py-4">
                  <Badge variant={getStatusColor(reg.status) as any} className="capitalize">
                    {reg.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setSelectedId(reg.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
            {filteredData.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                  No registrations found matching your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-border/50 text-sm text-muted-foreground flex justify-between items-center">
        <span>Showing {filteredData.length} of {data.length} entries</span>
      </div>

      {selectedId && (
        <DetailModal 
          registration={data.find(r => r.id === selectedId)!} 
          onClose={() => setSelectedId(null)} 
          onStatusChange={(newStatus) => {
            setData(data.map(r => r.id === selectedId ? { ...r, status: newStatus } : r));
            setSelectedId(null);
          }}
        />
      )}
    </Card>
  );
}
