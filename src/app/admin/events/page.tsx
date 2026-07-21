"use client";

import React, { useState } from "react";
import { useMock } from "@/lib/mockStore";
import { Button } from "@/components/ui/button";
import { Calendar, Sparkles, Clock } from "lucide-react";

export default function AdminEvents() {
  const { events, communities, addEvent } = useMock();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [communitySlug, setCommunitySlug] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !startDate || !communitySlug) return;

    addEvent({
      title,
      description,
      startDate: new Date(startDate).toISOString(),
      capacity: capacity ? parseInt(capacity, 10) : undefined,
      communitySlug,
    });

    setTitle("");
    setDescription("");
    setStartDate("");
    setCapacity("");
    setCommunitySlug("");
    setMessage("Event scheduled successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="p-6 space-y-6 font-sans">
      <div className="space-y-0.5">
        <h1 className="text-base font-bold text-foreground">Schedule Events</h1>
        <p className="text-xs text-muted-foreground">Manage schedules, room registrations, or host webinars.</p>
      </div>

      {message && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-700 text-xs font-bold p-3 rounded-lg flex items-center gap-2 select-none">
          <Sparkles className="h-4 w-4 text-green-600 animate-pulse" />
          <span>{message}</span>
        </div>
      )}

      {/* Event Form */}
      <form onSubmit={handleSubmit} className="border border-border/80 rounded-lg p-4 bg-background/50 space-y-3.5">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <Calendar className="h-3.5 w-3.5" />
          <span>New Event Agenda</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Event Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Flutter Bootcamp v2"
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Host Club/Community</label>
            <select
              required
              value={communitySlug}
              onChange={(e) => setCommunitySlug(e.target.value)}
              className="w-full h-9 rounded-md border border-border bg-background px-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="">Select community...</option>
              {communities.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.icon} {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Start Date & Time</label>
            <input
              type="datetime-local"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Capacity (Limit RSVPs)</label>
            <input
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="Leave blank for unlimited"
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-muted-foreground uppercase">Event Description</label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Room details, requirements, outline..."
            className="w-full rounded-md border border-border bg-background p-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none leading-normal"
          />
        </div>

        <Button type="submit" variant="default" size="sm" className="w-full h-9 text-xs font-bold rounded-md active:scale-98 transition-transform cursor-pointer">
          Schedule Event
        </Button>
      </form>

      {/* Scheduled Registry List */}
      <div className="border border-border/80 rounded-lg p-4 bg-background/50 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <Clock className="h-3.5 w-3.5" />
          <span>Scheduled Events Directory ({events.length})</span>
        </div>

        <div className="divide-y divide-border/40 max-h-60 overflow-y-auto pr-1">
          {events.map((evt) => (
            <div key={evt.id} className="flex items-center justify-between py-2.5 text-xs">
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-foreground truncate">{evt.title}</span>
                <span className="text-[10px] text-muted-foreground mt-0.5">
                  Host: {evt.community?.name || "Global"} •{" "}
                  {new Date(evt.startDate).toLocaleDateString()}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-muted-foreground shrink-0 bg-muted/65 border border-border/50 px-2 py-0.5 rounded-full">
                {evt.registeredCount} RSVPs {evt.capacity ? `/ ${evt.capacity}` : ""}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
