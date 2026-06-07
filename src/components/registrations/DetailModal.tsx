"use client";

import { useEffect, useRef } from "react";
import { Registration, RegistrationStatus } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, CheckCircle, XCircle, Clock, Mail, Printer } from "lucide-react";
import { getStatusColor } from "@/lib/utils";

interface DetailModalProps {
  registration: Registration;
  onClose: () => void;
  onStatusChange: (status: RegistrationStatus) => void;
}

export function DetailModal({ registration, onClose, onStatusChange }: DetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.close();
      setTimeout(onClose, 200); // Wait for transition
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleClose}
      className="backdrop:bg-black/40 backdrop:backdrop-blur-sm bg-transparent w-full max-w-2xl m-auto p-0 rounded-2xl shadow-2xl border border-white/20 dark:border-white/10"
    >
      <div className="bg-background/90 backdrop-blur-xl w-full text-foreground rounded-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border/50 flex items-center justify-between sticky top-0 bg-background/50 backdrop-blur-xl z-10">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Application Details</h2>
            <p className="text-sm text-muted-foreground">{registration.applicationNumber}</p>
          </div>
          <button 
            onClick={handleClose}
            className="p-2 hover:bg-accent rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                {registration.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-2xl font-bold">{registration.name}</h3>
                <Badge variant={getStatusColor(registration.status) as any} className="capitalize mt-1">
                  {registration.status}
                </Badge>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="icon"><Mail className="h-4 w-4" /></Button>
              <Button variant="outline" size="icon"><Printer className="h-4 w-4" /></Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Email Address</p>
                <p className="font-medium">{registration.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Mobile Number</p>
                <p className="font-medium">{registration.mobile}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registration Date</p>
                <p className="font-medium">{formatDate(registration.timestamp)}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Course Applied</p>
                <p className="font-medium">{registration.course}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="font-medium">{registration.department}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="font-medium">{registration.updatedAt ? formatDate(registration.updatedAt) : "-"}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-border/50 pt-6">
            <h4 className="font-medium mb-4">Activity Timeline</h4>
            <div className="relative border-l border-border/50 ml-3 space-y-6">
              <div className="relative pl-6">
                <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[6.5px] top-1" />
                <p className="text-sm font-medium">Application Submitted</p>
                <p className="text-xs text-muted-foreground">{formatDate(registration.timestamp)}</p>
              </div>
              {registration.updatedAt && (
                <div className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-emerald-500 rounded-full -left-[6.5px] top-1" />
                  <p className="text-sm font-medium">Status updated to {registration.status}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(registration.updatedAt)} by {registration.updatedBy}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-border/50 bg-background/50 backdrop-blur-xl flex justify-end gap-3 rounded-b-2xl">
          <Button 
            onClick={() => onStatusChange("approved")} 
            className={`bg-emerald-600 hover:bg-emerald-700 text-white ${registration.status === 'approved' ? 'opacity-50 pointer-events-none' : ''}`}
          >
            <CheckCircle className="h-4 w-4 mr-2" /> Approve
          </Button>
          <Button 
            onClick={() => onStatusChange("rejected")} 
            variant="destructive"
            className={`${registration.status === 'rejected' ? 'opacity-50 pointer-events-none' : ''}`}
          >
            <XCircle className="h-4 w-4 mr-2" /> Reject
          </Button>
          <Button 
            onClick={() => onStatusChange("hold")} 
            className={`bg-amber-500 hover:bg-amber-600 text-white ${registration.status === 'hold' ? 'opacity-50 pointer-events-none' : ''}`}
          >
            <Clock className="h-4 w-4 mr-2" /> Hold
          </Button>
        </div>
      </div>
    </dialog>
  );
}
