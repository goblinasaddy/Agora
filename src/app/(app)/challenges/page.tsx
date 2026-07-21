"use client";

import React from "react";
import { useMock } from "@/lib/mockStore";
import ChallengeCard from "@/features/challenges/components/ChallengeCard";
import { Trophy } from "lucide-react";

export default function ChallengesPage() {
  const { challenges, joinedSlugs } = useMock();

  // Partition challenges into joined and not joined, then sort chronologically (soonest deadline first)
  const joinedChallenges = challenges
    .filter((ch) => ch.community && joinedSlugs.includes(ch.community.slug))
    .sort((a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime());

  const notJoinedChallenges = challenges
    .filter((ch) => !ch.community || !joinedSlugs.includes(ch.community.slug))
    .sort((a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime());

  const allSortedChallenges = [...joinedChallenges, ...notJoinedChallenges];

  return (
    <div className="flex flex-col p-4 gap-4 font-sans w-full min-h-0 bg-background">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold tracking-tight">Challenges</h1>
      </div>

      {allSortedChallenges.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
          {allSortedChallenges.map((ch) => {
            const isJoined = ch.community && joinedSlugs.includes(ch.community.slug);
            return (
              <div key={ch.id} className="relative flex flex-col">
                {isJoined && (
                  <span className="absolute top-2.5 left-2.5 z-10 bg-emerald-600/90 text-white text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-sm select-none shadow-xs">
                    Joined Club
                  </span>
                )}
                <ChallengeCard challenge={ch} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="border border-border/80 border-dashed rounded-lg p-8 text-center flex flex-col items-center justify-center gap-2 mt-4">
          <Trophy className="h-8 w-8 text-muted-foreground/60" />
          <h3 className="text-sm font-bold text-foreground">No challenges active</h3>
          <p className="text-xs text-muted-foreground">Check back later or check another community.</p>
        </div>
      )}
    </div>
  );
}
