"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMock } from "@/lib/mockStore";
import {
  ShieldAlert,
  ArrowLeft,
  Users,
  Megaphone,
  Calendar,
  Trophy,
  BarChart,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const ADMIN_EMAILS = [
  "jr.aditya004@gmail.com",
  "aditya.singh145@s.amity.edu"
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { currentUser } = useMock();
  const pathname = usePathname();
  const router = useRouter();

  const isAdmin = ADMIN_EMAILS.includes(currentUser.email.toLowerCase().trim());

  if (!isAdmin) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground font-sans p-6 text-center">
        <div className="border border-border/80 rounded-xl p-8 max-w-sm space-y-4 bg-card shadow-sm">
          <div className="h-12 w-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
            <Lock className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h1 className="text-sm font-bold">Access Denied</h1>
            <p className="text-xs text-muted-foreground leading-normal">
              You do not have administrative privileges to access this area.
            </p>
          </div>
          <Button variant="default" size="sm" onClick={() => router.push("/")} className="w-full h-8 text-[11px] font-bold rounded-md">
            Return to Campus Feed
          </Button>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: "Overview", href: "/admin", icon: BarChart },
    { label: "Communities", href: "/admin/communities", icon: Users },
    { label: "Announcements", href: "/admin/announcements", icon: Megaphone },
    { label: "Events", href: "/admin/events", icon: Calendar },
    { label: "Challenges", href: "/admin/challenges", icon: Trophy },
  ];

  return (
    <div className="min-h-screen w-full flex bg-background text-foreground font-sans">
      {/* Admin Left Sidebar */}
      <aside className="w-60 border-r border-border bg-card flex flex-col h-screen sticky top-0 p-4 shrink-0">
        <div className="flex items-center gap-2 mb-6 px-2">
          <ShieldAlert className="h-5 w-5 text-red-600 shrink-0" />
          <span className="text-sm font-bold tracking-tight text-red-600">Agora Admin</span>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                  isActive
                    ? "bg-red-500/10 text-red-600 font-bold border-l-2 border-red-600 rounded-l-none"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Return to App link */}
        <div className="border-t border-border pt-4 shrink-0">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full px-3 py-2 text-xs font-bold border border-border/80 rounded-md hover:bg-muted transition-colors text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Student Campus</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 min-w-0 min-h-screen bg-muted/20 overflow-y-auto p-6">
        <div className="max-w-2xl mx-auto bg-card border border-border rounded-xl shadow-xs min-h-[500px]">
          {children}
        </div>
      </main>
    </div>
  );
}
