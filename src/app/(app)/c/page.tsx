"use client";

import React, { useState } from "react";
import { useMock } from "@/lib/mockStore";
import { Input } from "@/components/ui/input";
import { Search, Check, Plus, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CommunityIcon from "@/features/communities/components/CommunityIcon";

export default function CommunitiesPage() {
  const { communities, joinedSlugs, joinCommunity, leaveCommunity } = useMock();
  const [search, setSearch] = useState("");

  const filteredCommunities = communities.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase())
  );

  // Group by category
  const categories = Array.from(new Set(filteredCommunities.map((c) => c.category)));

  const handleToggleJoin = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    if (joinedSlugs.includes(slug)) {
      leaveCommunity(slug);
    } else {
      joinCommunity(slug);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-0 bg-background p-4 gap-4">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold tracking-tight">Communities</h1>
      </div>

      {/* Search Bar */}
      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search communities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-9 text-xs rounded-md border-border focus-visible:ring-1"
        />
      </div>

      {/* Grouped Listing */}
      <div className="flex-1 overflow-y-auto space-y-5 pr-0.5 scrollbar-none">
        {categories.length > 0 ? (
          categories.map((cat) => {
            const catCommunities = filteredCommunities.filter((c) => c.category === cat);

            return (
              <div key={cat} className="space-y-2">
                <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  {cat} ({catCommunities.length})
                </h2>
                <div className="grid gap-2">
                  {catCommunities.map((comm) => {
                    const isJoined = joinedSlugs.includes(comm.slug);

                    return (
                      <Link
                        key={comm.id}
                        href={`/c/${comm.slug}`}
                        className="flex items-start justify-between p-3 rounded-lg border border-border bg-card hover:border-muted-foreground/30 transition-colors gap-3"
                      >
                        {/* Info details */}
                        <div className="flex items-start gap-3 min-w-0">
                          <CommunityIcon slug={comm.slug} className="h-8 w-8 rounded-md mt-0.5 shadow-xs" />
                          <div className="min-w-0 flex flex-col gap-0.5">
                            <div className="flex items-center gap-1">
                              <h3 className="text-xs font-bold text-foreground truncate">
                                {comm.name}
                              </h3>
                              {comm.isOfficial && (
                                <ShieldCheck className="h-3.5 w-3.5 text-blue-500 fill-blue-500/10 shrink-0" />
                              )}
                            </div>
                            <p className="text-[11px] text-muted-foreground line-clamp-2 leading-normal">
                              {comm.description}
                            </p>
                            <span className="text-[9px] text-muted-foreground/80 mt-1">
                              {comm.memberCount} members
                            </span>
                          </div>
                        </div>

                        {/* Join trigger */}
                        <Button
                          variant={isJoined ? "secondary" : "default"}
                          size="sm"
                          onClick={(e) => handleToggleJoin(e, comm.slug)}
                          className="h-7 px-2.5 text-[10px] font-bold rounded-md shrink-0 active:scale-95 transition-transform"
                        >
                          {isJoined ? (
                            <>
                              <Check className="h-3 w-3 mr-1" />
                              Joined
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3 mr-1" />
                              Join
                            </>
                          )}
                        </Button>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-2xl">🔍</span>
            <h3 className="text-sm font-semibold mt-2 text-foreground">No communities found</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
              We couldn't find anything matching your search term.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
