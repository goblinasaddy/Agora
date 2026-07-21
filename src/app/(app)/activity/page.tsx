"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useMock } from "@/lib/mockStore";
import { Bell, Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ActivityPage() {
  const router = useRouter();
  const { notifications, markNotificationAsRead } = useMock();

  const handleNotificationClick = (id: string, link: string | null) => {
    markNotificationAsRead(id);
    if (link) {
      router.push(link);
    }
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${Math.max(1, diffMins)}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="flex flex-col w-full min-h-0 bg-background p-4 gap-4 font-sans">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold tracking-tight">Activity</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Stay updated with replies to your posts, contest results, and event announcements.
        </p>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5 scrollbar-none">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <button
              key={notif.id}
              onClick={() => handleNotificationClick(notif.id, notif.link)}
              className={`w-full text-left p-3 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                notif.isRead
                  ? "bg-card border-border hover:bg-muted/40"
                  : "bg-primary/5 border-primary/20 hover:bg-primary/10"
              }`}
            >
              {/* Notification Icon */}
              <div className={`p-1.5 rounded-full shrink-0 mt-0.5 ${
                notif.isRead
                  ? "bg-muted text-muted-foreground"
                  : "bg-primary/15 text-primary"
              }`}>
                <Bell className="h-3.5 w-3.5" />
              </div>

              {/* Notification Details */}
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs truncate ${notif.isRead ? "font-semibold text-foreground/90" : "font-extrabold text-foreground"}`}>
                    {notif.title}
                  </span>
                  <span className="text-[9px] text-muted-foreground/80 shrink-0">
                    {formatTime(notif.createdAt)}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-normal line-clamp-2">
                  {notif.content}
                </p>
              </div>

              {/* Unread Indicator dot */}
              {!notif.isRead && (
                <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-2" />
              )}
            </button>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-2xl">🔔</span>
            <h3 className="text-sm font-semibold mt-2 text-foreground">All caught up!</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
              No new alerts. We'll notify you when someone responds or when matches start!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
