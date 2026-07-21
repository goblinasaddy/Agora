"use client";

import React from "react";
import { Calendar, MapPin, Users, Globe, Check } from "lucide-react";
import { Event } from "@/lib/mockData";
import { useMock } from "@/lib/mockStore";
import { Button } from "@/components/ui/button";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const { registerEvent, unregisterEvent } = useMock();

  const handleToggleRegister = () => {
    if (event.memberRegistered) {
      unregisterEvent(event.id);
    } else {
      registerEvent(event.id);
    }
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  const isFull = event.capacity ? event.registeredCount >= event.capacity : false;

  return (
    <div className="border border-border bg-card text-card-foreground rounded-lg overflow-hidden shadow-xs flex flex-col font-sans">
      {event.coverImage && (
        <div className="relative h-28 w-full bg-muted overflow-hidden border-b border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-3 flex flex-col gap-2">
        {/* Meta Header */}
        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
          <div className="flex items-center gap-1 font-semibold text-primary">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(event.startDate)}</span>
          </div>
          <span className={`px-1.5 py-0.5 rounded-sm font-bold text-[9px] uppercase tracking-wider ${
            event.status === "UPCOMING"
              ? "bg-green-500/10 text-green-600"
              : event.status === "ONGOING"
              ? "bg-orange-500/10 text-orange-600 font-semibold"
              : "bg-muted text-muted-foreground"
          }`}>
            {event.status}
          </span>
        </div>

        {/* Title & Description */}
        <div className="space-y-0.5">
          <h3 className="text-xs font-bold text-foreground leading-snug">{event.title}</h3>
          <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Location & Details */}
        <div className="flex flex-col gap-1 text-[10px] text-muted-foreground/90 mt-1 border-t border-border/40 pt-1.5">
          <div className="flex items-center gap-1.5">
            {event.locationType === "PHYSICAL" ? (
              <MapPin className="h-3 w-3 text-muted-foreground shrink-0" />
            ) : (
              <Globe className="h-3 w-3 text-muted-foreground shrink-0" />
            )}
            <span className="truncate">{event.location}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Users className="h-3 w-3 text-muted-foreground shrink-0" />
            <span>
              {event.registeredCount}
              {event.capacity ? ` / ${event.capacity}` : ""} RSVP'd
            </span>
            {event.capacity && !event.memberRegistered && event.capacity - event.registeredCount <= 5 && !isFull && (
              <span className="text-destructive font-bold text-[9px] ml-1">
                ({event.capacity - event.registeredCount} spots left!)
              </span>
            )}
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-border/40 gap-4">
          <span className="text-[9px] text-muted-foreground/80 truncate">
            by u/{event.organizer.profileSlug}
          </span>

          <Button
            variant={event.memberRegistered ? "secondary" : "default"}
            size="sm"
            onClick={handleToggleRegister}
            disabled={isFull && !event.memberRegistered}
            className="h-7 px-3 text-[10px] font-bold rounded-md active:scale-95 transition-transform shrink-0"
          >
            {event.memberRegistered ? (
              <>
                <Check className="h-3 w-3 mr-1" />
                RSVP'd
              </>
            ) : isFull ? (
              "Full"
            ) : (
              "RSVP"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
