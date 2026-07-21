"use client";

import React from "react";

interface CommunityIconProps {
  slug: string;
  className?: string;
}

export default function CommunityIcon({ slug, className = "h-8 w-8" }: CommunityIconProps) {
  // Normalize slug to match keys
  const key = slug.toLowerCase().replace(/[^a-z0-9]/g, "");

  let mascotUrl = "";

  switch (key) {
    case "aiclub":
      // AI Club - Coder/Robotics engineer character mascot
      mascotUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=geek-gamer&accessories=glasses";
      break;

    case "sportsclub":
      // Sports Club - Active athlete character mascot
      mascotUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=athlete";
      break;

    case "codingclub":
      // Coding Club - Developer character mascot
      mascotUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=hacker-tim";
      break;

    case "musicclub":
      // Music Club - DJ with earphones character mascot
      mascotUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=dj&accessories=earphones";
      break;

    case "businessclub":
      // Business Club - Entrepreneur/Leader character mascot
      mascotUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=roboticist";
      break;

    default:
      // Fallback - General student character mascot
      mascotUrl = `https://api.dicebear.com/7.x/adventurer/svg?seed=${key || "general"}`;
      break;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={mascotUrl}
      alt={`${slug} mascot`}
      className={`${className} object-cover shrink-0 select-none bg-muted rounded-lg border border-border/60`}
    />
  );
}
