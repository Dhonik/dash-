"use client";

import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";
import { CheckCircle, AlertCircle, Info, Bell, UserPlus } from "lucide-react";

export default function NotificationsPage() {
  const getIcon = (type: string) => {
    switch (type) {
      case "new_registration": return <UserPlus className="h-5 w-5 text-blue-500" />;
      case "approved": return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      case "rejected": return <AlertCircle className="h-5 w-5 text-red-500" />;
      default: return <Info className="h-5 w-5 text-indigo-500" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-2">
            Recent activities and system alerts.
          </p>
        </div>
        <button className="text-sm text-indigo-600 hover:underline">
          Mark all as read
        </button>
      </div>

      <Card className="glass-card overflow-hidden">
        <div className="divide-y divide-border/50">
          {MOCK_NOTIFICATIONS.map((notif) => (
            <div 
              key={notif.id} 
              className={`p-4 sm:p-6 flex gap-4 transition-colors hover:bg-accent/30 ${!notif.read ? 'bg-indigo-500/5 dark:bg-indigo-500/10' : ''}`}
            >
              <div className={`mt-1 p-2 rounded-full flex-shrink-0 ${!notif.read ? 'bg-indigo-100 dark:bg-indigo-900/30' : 'bg-accent'}`}>
                {getIcon(notif.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className={`font-semibold ${!notif.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {notif.title}
                  </h3>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {formatDistanceToNow(new Date(notif.timestamp), { addSuffix: true })}
                  </span>
                </div>
                <p className={`mt-1 text-sm ${!notif.read ? 'text-foreground/90' : 'text-muted-foreground'}`}>
                  {notif.message}
                </p>
                {notif.registrationId && (
                  <button className="mt-3 text-xs font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 px-3 py-1.5 rounded-full transition-colors">
                    View Application
                  </button>
                )}
              </div>
              {!notif.read && (
                <div className="flex-shrink-0 flex items-center">
                  <div className="h-2 w-2 rounded-full bg-indigo-600" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
