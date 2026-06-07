"use client";

import { motion } from "framer-motion";
import { MOCK_REGISTRATIONS } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { timeAgo, getStatusColor } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RecentRegistrations() {
  const recent = MOCK_REGISTRATIONS.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
    >
      <Card className="glass-card overflow-hidden flex flex-col h-full">
        <div className="p-6 border-b border-border/50 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Registrations</h2>
          <Button variant="ghost" size="sm" asChild className="text-indigo-600 dark:text-indigo-400">
            <Link href="/registrations">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="divide-y divide-border/50 flex-1">
          {recent.map((reg) => (
            <div key={reg.id} className="p-4 hover:bg-accent/50 transition-colors flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center font-bold text-sm">
                  {reg.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{reg.name}</p>
                  <p className="text-xs text-muted-foreground">{reg.applicationNumber} • {timeAgo(reg.timestamp)}</p>
                </div>
              </div>
              
              <Badge variant={getStatusColor(reg.status) as any} className="capitalize">
                {reg.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
