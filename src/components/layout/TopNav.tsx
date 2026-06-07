"use client";

import { Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-data";

export function TopNav({ onMenuClick }: { onMenuClick: () => void }) {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const unreadCount = MOCK_NOTIFICATIONS.filter(n => !n.read).length;

  useEffect(() => setMounted(true), []);

  const getPageTitle = () => {
    if (pathname === "/") return "Dashboard Overview";
    if (pathname.startsWith("/analytics")) return "Analytics Overview";
    if (pathname.startsWith("/reports")) return "System Reports";
    if (pathname.startsWith("/settings")) return "Account Settings";
    if (pathname.startsWith("/registrations")) return "Student Registrations";
    return "Dashboard Overview";
  };

  return (
    <header className="h-[70px] border-b border-slate-200 bg-white sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4 flex-1">
        <button onClick={onMenuClick} className="lg:hidden text-slate-500 hover:text-slate-900">
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-base font-bold tracking-tight text-slate-900 leading-none">{getPageTitle()}</h1>
          <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-medium">
            Welcome back, Admin <span className="text-amber-500">👋</span>
          </p>
        </div>
      </div>
 
      <div className="flex items-center gap-3">
      </div>
    </header>
  );
}
