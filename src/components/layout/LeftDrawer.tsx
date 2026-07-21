"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Award,
  ShieldAlert,
} from "lucide-react";
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { useMock } from "@/lib/mockStore";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Communities", href: "/c", icon: Users },
  { label: "Events", href: "/events", icon: Calendar },
  { label: "Challenges", href: "/challenges", icon: Trophy },
  { label: "Leaderboard", href: "/leaderboard", icon: Award },
  { label: "Resources", href: "/resources", icon: FileText },
];

const FOOTER_ITEMS = [
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "About", href: "/about", icon: Info },
];

const ADMIN_EMAILS = [
  "jr.aditya004@gmail.com",
  "aditya.singh145@s.amity.edu"
];

export default function LeftDrawer() {
  const pathname = usePathname();
  const { currentUser } = useMock();

  const isAdmin = ADMIN_EMAILS.includes(currentUser.email.toLowerCase().trim());

  return (
    <SheetContent side="left" className="w-[280px] p-0 flex flex-col h-full bg-background border-r border-border font-sans">
      <SheetHeader className="p-4 border-b border-border text-left">
        <SheetClose render={
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="h-6 w-6 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs font-mono font-bold">A</span>
            <span className="text-base font-bold text-foreground">Agora</span>
          </Link>
        } />
      </SheetHeader>

      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
          Navigation
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <SheetClose
              key={item.href}
              render={
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                    isActive
                      ? "bg-secondary text-secondary-foreground font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                />
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </SheetClose>
          );
        })}

        {isAdmin && (
          <SheetClose
            render={
              <Link
                href="/admin"
                className="flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors text-red-600 bg-red-500/5 hover:bg-red-500/10 font-bold"
              />
            }
          >
            <ShieldAlert className="h-4 w-4 shrink-0 text-red-600" />
            Admin Panel
          </SheetClose>
        )}
      </div>

      <div className="p-2 border-t border-border space-y-1">
        {FOOTER_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <SheetClose
              key={item.href}
              render={
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-colors ${
                    isActive
                      ? "bg-secondary text-secondary-foreground font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                />
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </SheetClose>
          );
        })}
        <div className="text-[9px] text-muted-foreground px-3 pt-2 text-center">
          Agora v0.1.0 (Beta)
        </div>
      </div>
    </SheetContent>
  );
}
