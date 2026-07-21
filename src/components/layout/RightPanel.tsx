"use client";

import React from "react";
import Link from "next/link";
import { useMock } from "@/lib/mockStore";
import { Calendar, Trophy, Megaphone, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import CommunityIcon from "@/features/communities/components/CommunityIcon";

export default function RightPanel() {
  const { events, challenges, posts, communities, joinedSlugs, joinCommunity, leaveCommunity } = useMock();

  // Get announcements, upcoming events, and active challenges
  const recentAnnouncements = posts.filter((p) => p.isCampusAnnouncement).slice(0, 2);
  const upcomingEvents = events.filter((e) => e.status === "UPCOMING").slice(0, 2);
  const activeChallenges = challenges.filter((c) => c.status === "ACTIVE").slice(0, 2);

  // Suggested communities (not joined yet)
  const suggestedComms = communities
    .filter((c) => !joinedSlugs.includes(c.slug))
    .slice(0, 3);

  const handleToggleJoin = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    if (joinedSlugs.includes(slug)) {
      leaveCommunity(slug);
    } else {
      joinCommunity(slug);
    }
  };

  return (
    <aside className="w-80 border-l border-border bg-background flex flex-col h-screen sticky top-0 font-sans p-4 shrink-0 space-y-5 overflow-y-auto scrollbar-none">
      {/* 1. Announcements Widget */}
      {recentAnnouncements.length > 0 && (
        <div className="border border-border/80 rounded-lg p-3 space-y-2 bg-muted/10">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-destructive uppercase tracking-wider">
            <Megaphone className="h-3.5 w-3.5" />
            <span>Campus Alerts</span>
          </div>
          <div className="space-y-2 divide-y divide-border/40">
            {recentAnnouncements.map((ann, idx) => (
              <Link
                key={ann.id}
                href={`/p/${ann.id}`}
                className={`block text-xs font-semibold leading-snug hover:underline text-foreground pt-1.5 ${
                  idx === 0 ? "pt-0" : ""
                }`}
              >
                📢 {ann.title}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 2. Upcoming Events */}
      <div className="border border-border/80 rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <Calendar className="h-3.5 w-3.5" />
          <span>Upcoming Events</span>
        </div>
        {upcomingEvents.length > 0 ? (
          <div className="space-y-2">
            {upcomingEvents.map((evt) => (
              <Link
                key={evt.id}
                href={`/c/${evt.community?.slug || "ai-club"}`}
                className="block p-2 rounded hover:bg-muted/40 border border-border/40 transition-colors space-y-0.5"
              >
                <span className="text-[11px] font-bold text-foreground line-clamp-1">
                  {evt.title}
                </span>
                <span className="text-[9px] text-muted-foreground block">
                  {new Date(evt.startDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <span className="text-[10px] text-muted-foreground block py-1">No upcoming events.</span>
        )}
      </div>

      {/* 3. Active Challenges */}
      <div className="border border-border/80 rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <Trophy className="h-3.5 w-3.5" />
          <span>Active Contests</span>
        </div>
        {activeChallenges.length > 0 ? (
          <div className="space-y-2">
            {activeChallenges.map((ch) => (
              <Link
                key={ch.id}
                href={`/c/${ch.community?.slug || "ai-club"}`}
                className="block p-2 rounded hover:bg-muted/40 border border-border/40 transition-colors flex items-center justify-between gap-2"
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-bold text-foreground truncate">
                    {ch.title}
                  </span>
                  <span className="text-[9px] text-orange-600 font-bold block mt-0.5">
                    +{ch.points} pts • {ch.difficulty}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <span className="text-[10px] text-muted-foreground block py-1">No active challenges.</span>
        )}
      </div>

      {/* 4. Suggested Communities */}
      {suggestedComms.length > 0 && (
        <div className="border border-border/80 rounded-lg p-3 space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span>Discover Clubs</span>
            <Link href="/c" className="text-[9px] text-primary lowercase font-medium hover:underline">
              see all
            </Link>
          </div>

          <div className="space-y-2">
            {suggestedComms.map((comm) => (
              <div key={comm.id} className="flex items-center justify-between gap-2 text-xs">
                <Link
                  href={`/c/${comm.slug}`}
                  className="flex items-center gap-1.5 hover:underline font-semibold text-foreground min-w-0"
                >
                  <CommunityIcon slug={comm.slug} className="h-4.5 w-4.5 rounded-sm shrink-0 shadow-xs" />
                  <span className="truncate">{comm.name}</span>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => handleToggleJoin(e, comm.slug)}
                  className="h-6 px-2 text-[9px] font-bold border border-border/80 hover:bg-muted text-muted-foreground hover:text-foreground shrink-0 rounded active:scale-95"
                >
                  <Plus className="h-3 w-3 mr-0.5" />
                  Join
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
