"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMock } from "@/lib/mockStore";
import {
  Home,
  Users,
  Calendar,
  Trophy,
  FileText,
  Bookmark,
  Heart,
  Settings,
  Info,
  ShieldAlert,
  Award,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const ADMIN_EMAILS = [
  "jr.aditya004@gmail.com",
  "aditya.singh145@s.amity.edu"
];

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Communities", href: "/c", icon: Users },
  { label: "Events", href: "/events", icon: Calendar },
  { label: "Challenges", href: "/challenges", icon: Trophy },
  { label: "Leaderboard", href: "/leaderboard", icon: Award },
  { label: "Resources", href: "/resources", icon: FileText },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { currentUser } = useMock();

  const isAdmin = ADMIN_EMAILS.includes(currentUser.email.toLowerCase().trim());

  return (
    <aside className="w-64 border-r border-border bg-background flex flex-col h-screen sticky top-0 font-sans p-4 shrink-0">
      {/* Brand Header */}
      <Link
        href="/"
        className="flex items-center gap-2 mb-6 px-2 hover:opacity-80 transition-opacity cursor-pointer"
      >
        <span className="h-7 w-7 rounded bg-primary flex items-center justify-center text-primary-foreground text-sm font-mono font-bold">
          A
        </span>
        <span className="text-base font-bold tracking-tight">Agora</span>
      </Link>

      {/* Navigation list */}
      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-none">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                isActive
                  ? "bg-secondary text-secondary-foreground font-bold"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        {/* Admin Link if allowlisted */}
        {isAdmin && (
          <Link
            href="/admin"
            className={`flex items-center gap-3 px-3 py-2 text-sm font-bold rounded-md transition-colors text-red-600 bg-red-500/5 hover:bg-red-500/10`}
          >
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>Admin Panel</span>
          </Link>
        )}
      </nav>

      {/* Footer Navigation & Settings */}
      <div className="border-t border-border/60 pt-4 space-y-3 shrink-0">
        <div className="space-y-1">
          <Link
            href="/settings"
            className={`flex items-center gap-3 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
              pathname === "/settings"
                ? "bg-secondary text-secondary-foreground font-bold"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Settings className="h-4 w-4 shrink-0" />
            <span>Settings</span>
          </Link>
          <Link
            href="/about"
            className={`flex items-center gap-3 px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
              pathname === "/about"
                ? "bg-secondary text-secondary-foreground font-bold"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <Info className="h-4 w-4 shrink-0" />
            <span>About</span>
          </Link>
        </div>

        {/* User Card */}
        <Link
          href="/profile"
          className="flex items-center gap-2.5 p-2 bg-muted/30 border border-border/50 rounded-lg hover:bg-muted/60 transition-colors w-full cursor-pointer"
        >
          <Avatar className="h-8 w-8 border border-border shrink-0">
            <AvatarImage src={currentUser.avatarUrl || ""} alt={currentUser.fullName} />
            <AvatarFallback className="text-[10px] font-bold font-mono">
              {currentUser.fullName.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="text-sm font-bold text-foreground truncate leading-none">
              {currentUser.fullName}
            </span>
            <span className="text-xs text-muted-foreground truncate leading-none">
              u/{currentUser.profileSlug}
            </span>
          </div>
        </Link>
      </div>
    </aside>
  );
}
