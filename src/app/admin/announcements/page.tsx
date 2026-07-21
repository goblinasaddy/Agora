"use client";

import React, { useState } from "react";
import { useMock } from "@/lib/mockStore";
import { Button } from "@/components/ui/button";
import { Megaphone, Sparkles, MessageSquare } from "lucide-react";

export default function AdminAnnouncements() {
  const { posts, createAnnouncement } = useMock();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const announcements = posts.filter((p) => p.isCampusAnnouncement);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    createAnnouncement({ title, content });
    setTitle("");
    setContent("");
    setMessage("Announcement broadcasted successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="p-6 space-y-6 font-sans">
      <div className="space-y-0.5">
        <h1 className="text-base font-bold text-foreground">Campus Announcements</h1>
        <p className="text-xs text-muted-foreground">Broadcast priority news, system alerts, or notifications to all students.</p>
      </div>

      {message && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-700 text-xs font-bold p-3 rounded-lg flex items-center gap-2 select-none">
          <Sparkles className="h-4 w-4 text-green-600 animate-pulse" />
          <span>{message}</span>
        </div>
      )}

      {/* Broadcaster Form */}
      <form onSubmit={handleSubmit} className="border border-border/80 rounded-lg p-4 bg-background/50 space-y-3.5">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <Megaphone className="h-3.5 w-3.5 text-red-500" />
          <span>New Alert Broadcast</span>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-muted-foreground uppercase">Announcement Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. End-Term Examination Schedule Released"
            className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-muted-foreground uppercase">Alert Content Body</label>
          <textarea
            required
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write details regarding dates, room allocations, rules, or links..."
            className="w-full rounded-md border border-border bg-background p-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none leading-normal"
          />
        </div>

        <Button type="submit" variant="default" size="sm" className="w-full h-9 text-xs font-bold rounded-md active:scale-98 transition-transform cursor-pointer">
          Broadcast to Campus
        </Button>
      </form>

      {/* Broadcast History */}
      <div className="border border-border/80 rounded-lg p-4 bg-background/50 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Urgent Alerts Feed ({announcements.length})</span>
        </div>

        <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
          {announcements.length > 0 ? (
            announcements.map((ann) => (
              <div key={ann.id} className="p-3 border border-border/40 rounded bg-background flex flex-col gap-1 text-xs">
                <span className="font-bold text-foreground leading-snug">{ann.title}</span>
                <span className="text-muted-foreground line-clamp-2 leading-relaxed">{ann.content}</span>
                <span className="text-[9px] text-muted-foreground mt-1">
                  Posted {new Date(ann.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))
          ) : (
            <span className="text-xs text-muted-foreground block py-1">No announcements published yet.</span>
          )}
        </div>
      </div>
    </div>
  );
}
