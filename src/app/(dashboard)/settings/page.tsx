"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Building2, Mail, Shield, UserCircle, Database, Smartphone } from "lucide-react";

export default function SettingsPage() {
  const { user } = useAuth();

  const sections = [
    { id: "profile", title: "My Profile", icon: UserCircle, desc: "Manage your personal account settings" },
    { id: "university", title: "University Details", icon: Building2, desc: "Update institution name, logo, and contact info" },
    { id: "security", title: "Security & Access", icon: Shield, desc: "Role-based access control and API keys" },
    { id: "notifications", title: "Email & Notifications", icon: Mail, desc: "Configure SMTP and alert preferences" },
    { id: "integrations", title: "Google Sheets Sync", icon: Database, desc: "Manage Google Cloud Service Account credentials" },
    { id: "appearance", title: "Appearance", icon: Smartphone, desc: "Customize dashboard theme and branding" },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage application configurations and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
          {sections.map((sec, i) => (
            <button 
              key={sec.id} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${i === 0 ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium' : 'hover:bg-accent text-muted-foreground'}`}
            >
              <sec.icon className="h-5 w-5" />
              {sec.title}
            </button>
          ))}
        </div>

        <div className="md:col-span-2">
          <Card className="glass-card p-6 sm:p-8">
            <h2 className="text-xl font-semibold mb-6">My Profile</h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                  {user?.displayName?.charAt(0) || "U"}
                </div>
                <div>
                  <Button variant="outline">Change Avatar</Button>
                  <p className="text-sm text-muted-foreground mt-2">JPG, GIF or PNG. 1MB max.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <input type="text" defaultValue={user?.displayName} className="w-full bg-background border border-border rounded-lg px-4 py-2 outline-none focus:border-indigo-500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <input type="email" defaultValue={user?.email} disabled className="w-full bg-accent/50 border border-border rounded-lg px-4 py-2 outline-none text-muted-foreground cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Role</label>
                  <input type="text" defaultValue={user?.role.replace("_", " ").toUpperCase()} disabled className="w-full bg-accent/50 border border-border rounded-lg px-4 py-2 outline-none text-muted-foreground cursor-not-allowed" />
                </div>
              </div>

              <div className="pt-4 border-t border-border/50 flex justify-end">
                <Button className="bg-indigo-600 hover:bg-indigo-700">Save Changes</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
