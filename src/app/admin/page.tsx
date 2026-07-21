"use client";

import React from "react";
import { useMock } from "@/lib/mockStore";
import { Users, Calendar, Trophy, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AdminOverview() {
  const { communities, events, challenges, posts } = useMock();

  const stats = [
    { label: "Total Communities", value: communities.length, icon: Users, color: "text-blue-600 bg-blue-500/10" },
    { label: "Campus Feed Posts", value: posts.length, icon: FileText, color: "text-purple-600 bg-purple-500/10" },
    { label: "Upcoming Events", value: events.length, icon: Calendar, color: "text-green-600 bg-green-500/10" },
    { label: "Active Challenges", value: challenges.length, icon: Trophy, color: "text-orange-600 bg-orange-500/10" },
  ];

  return (
    <div className="p-6 space-y-6 font-sans">
      <div className="space-y-0.5">
        <h1 className="text-base font-bold text-foreground">Admin Overview</h1>
        <p className="text-xs text-muted-foreground">Manage your college digital campus parameters.</p>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <div key={st.label} className="border border-border/80 rounded-lg p-4 bg-background/50 flex items-center gap-4">
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${st.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex flex-col">
                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{st.label}</span>
                <span className="text-base font-extrabold text-foreground mt-0.5 leading-none">{st.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Links */}
      <div className="border border-border/80 rounded-lg p-4 space-y-3 bg-background/50">
        <h2 className="text-xs font-bold text-foreground uppercase tracking-wider">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-2">
          <Link
            href="/admin/communities"
            className="flex items-center justify-between p-2.5 rounded border border-border/40 hover:bg-muted/40 transition-colors text-xs font-semibold text-foreground group"
          >
            <span>Create & Register Community Club</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </Link>
          <Link
            href="/admin/announcements"
            className="flex items-center justify-between p-2.5 rounded border border-border/40 hover:bg-muted/40 transition-colors text-xs font-semibold text-foreground group"
          >
            <span>Publish Urgent Campus Announcement</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </Link>
          <Link
            href="/admin/events"
            className="flex items-center justify-between p-2.5 rounded border border-border/40 hover:bg-muted/40 transition-colors text-xs font-semibold text-foreground group"
          >
            <span>Schedule Campus Event & Capacity Limits</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </Link>
          <Link
            href="/admin/challenges"
            className="flex items-center justify-between p-2.5 rounded border border-border/40 hover:bg-muted/40 transition-colors text-xs font-semibold text-foreground group"
          >
            <span>Publish Technical Solve Challenge</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </Link>
        </div>
      </div>
    </div>
  );
}
