"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Plus, Bell, User } from "lucide-react";

const BOTTOM_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Communities", href: "/c", icon: Users },
  { label: "Create", href: "/create", icon: Plus, isAction: true },
  { label: "Activity", href: "/activity", icon: Bell },
  { label: "Profile", href: "/profile", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 z-40 flex h-14 w-full max-w-xl items-center justify-around border-t border-border bg-background/95 px-2 backdrop-blur-md shadow-sm">
      {BOTTOM_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));

        if (item.isAction) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-transform active:scale-95 hover:bg-primary/95"
              aria-label={item.label}
            >
              <Plus className="h-5 w-5" />
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center flex-1 py-1 text-center transition-colors ${
              isActive
                ? "text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-[18px] w-[18px]" />
            <span className="text-[9px] mt-1 tracking-tight leading-none">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
