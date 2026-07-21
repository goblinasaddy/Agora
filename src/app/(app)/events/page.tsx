"use client";

import React from "react";
import { useMock } from "@/lib/mockStore";
import EventCard from "@/features/events/components/EventCard";
import { Calendar } from "lucide-react";

export default function EventsPage() {
  const { events, joinedSlugs } = useMock();

  // Partition events into joined and not joined, then sort chronologically (earliest first)
  const joinedEvents = events
    .filter((e) => e.community && joinedSlugs.includes(e.community.slug))
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  const notJoinedEvents = events
    .filter((e) => !e.community || !joinedSlugs.includes(e.community.slug))
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  const allSortedEvents = [...joinedEvents, ...notJoinedEvents];

  return (
    <div className="flex flex-col p-4 gap-4 font-sans">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold tracking-tight">Events</h1>
      </div>

      {allSortedEvents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
          {allSortedEvents.map((evt) => {
            const isJoined = evt.community && joinedSlugs.includes(evt.community.slug);
            return (
              <div key={evt.id} className="relative flex flex-col gap-1">
                {/* Visual badge indicator for joined communities */}
                {isJoined && (
                  <span className="absolute top-2 left-2 z-10 bg-primary/95 text-primary-foreground text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm select-none shadow-sm backdrop-blur-xs">
                    Joined Club Event
                  </span>
                )}
                <EventCard event={evt} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="border border-border/80 border-dashed rounded-lg p-8 text-center flex flex-col items-center justify-center gap-2 mt-4">
          <Calendar className="h-8 w-8 text-muted-foreground/60" />
          <h3 className="text-sm font-bold text-foreground">No events scheduled</h3>
          <p className="text-xs text-muted-foreground">Check back later or check another campus community.</p>
        </div>
      )}
    </div>
  );
}
