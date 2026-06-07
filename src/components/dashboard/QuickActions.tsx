"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Download, RefreshCw, Settings2 } from "lucide-react";

export function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.5 }}
    >
      <Card className="glass-card p-6">
        <h2 className="text-lg font-semibold mb-6">Quick Actions</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <Button variant="default" className="w-full justify-start h-auto py-4 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl">
            <Plus className="h-5 w-5 mr-3" />
            <div className="text-left">
              <div className="font-semibold">New Entry</div>
              <div className="text-xs opacity-80 font-normal">Add manual record</div>
            </div>
          </Button>

          <Button variant="outline" className="w-full justify-start h-auto py-4 px-4 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:border-indigo-200 dark:hover:border-indigo-800">
            <Download className="h-5 w-5 mr-3 text-indigo-500" />
            <div className="text-left">
              <div className="font-semibold">Export Data</div>
              <div className="text-xs text-muted-foreground font-normal">Download report</div>
            </div>
          </Button>

          <Button variant="outline" className="w-full justify-start h-auto py-4 px-4 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-500/10 hover:border-purple-200 dark:hover:border-purple-800">
            <RefreshCw className="h-5 w-5 mr-3 text-purple-500" />
            <div className="text-left">
              <div className="font-semibold">Sync Sheets</div>
              <div className="text-xs text-muted-foreground font-normal">Force data pull</div>
            </div>
          </Button>

          <Button variant="outline" className="w-full justify-start h-auto py-4 px-4 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-500/10 hover:border-emerald-200 dark:hover:border-emerald-800">
            <Settings2 className="h-5 w-5 mr-3 text-emerald-500" />
            <div className="text-left">
              <div className="font-semibold">Configure</div>
              <div className="text-xs text-muted-foreground font-normal">Dashboard settings</div>
            </div>
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
