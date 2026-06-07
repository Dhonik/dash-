"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS, LOGOUT_ICON } from "@/lib/constants";
import { useAuth } from "@/contexts/AuthContext";
import { GraduationCap, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const pathname = usePathname(); const router = useRouter();
  const { signOut, user } = useAuth();

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={cn(
          "fixed top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-sm",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-[70px] flex items-center px-3 border-b border-slate-100 bg-white relative">
          <img src="/logo.png" alt="Rathinam Global University" className="h-[58px] w-auto object-contain" />
          <button onClick={() => setOpen(false)} className="absolute right-4 top-1/2 -translate-y-1/2 lg:hidden text-slate-400 hover:text-slate-600">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-5 px-3 flex flex-col gap-0.5">
          <div className="text-[11px] font-bold text-slate-400 tracking-[0.08em] px-3 mb-3 uppercase">Main Menu</div>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            const exactActive = item.href === "/" ? pathname === "/" : isActive;
            const Icon = item.icon;

            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                <div
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors relative group text-[13.5px] font-semibold",
                    exactActive 
                      ? "text-purple-700 bg-purple-50" 
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  )}
                >
                  <Icon className={cn("h-[18px] w-[18px]", exactActive ? "text-purple-600" : "text-slate-400 group-hover:text-slate-600")} strokeWidth={exactActive ? 2.5 : 2} />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="p-4 mt-auto">
          <button
            onClick={async () => { await signOut(); router.replace('/login'); }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <LOGOUT_ICON className="h-4 w-4" />
            Logout
          </button>
        </div>
      </motion.aside>
    </>
  );
}
