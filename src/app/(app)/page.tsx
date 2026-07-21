"use client";

import React, { useState } from "react";
import { useMock } from "@/lib/mockStore";
import FeedCard from "@/features/feed/components/FeedCard";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function HomePage() {
  const { posts, currentUser } = useMock();
  const [filter, setFilter] = useState<"ALL" | "DISCUSSION" | "QUESTION" | "POLL" | "RESOURCE">("ALL");

  // Filter posts
  const filteredPosts = posts.filter((p) => {
    if (filter === "ALL") return true;
    return p.type === filter;
  });

  return (
    <div className="flex flex-col w-full min-h-0 bg-background">
      {/* Create Post Quick Bar */}
      <div className="p-3.5 border-b border-border/60 bg-card flex items-center gap-3 shrink-0 font-sans">
        <Avatar className="h-8 w-8 border border-border shrink-0 shadow-xs">
          <AvatarImage src={currentUser.avatarUrl || ""} alt={currentUser.fullName} />
          <AvatarFallback className="text-[10px] font-bold font-mono">
            {currentUser.fullName.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <Link
          href="/create"
          className="flex-1 h-9 px-4 bg-muted hover:bg-muted/80 rounded-full border border-border flex items-center justify-between text-xs text-muted-foreground transition-all cursor-pointer select-none"
        >
          <span>Create a post!!</span>
          <span className="text-xs select-none">✏️</span>
        </Link>
      </div>

      {/* Filter Tabs / Chips */}
      <div className="flex items-center gap-1.5 px-4 py-2 overflow-x-auto scrollbar-none border-b border-border/60 shrink-0 bg-background/50 sticky top-0 z-30 backdrop-blur-xs">
        {(["ALL", "DISCUSSION", "QUESTION", "POLL", "RESOURCE"] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1 rounded-full text-xs font-semibold tracking-tight uppercase border transition-all shrink-0 cursor-pointer ${
              filter === type
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground border-border hover:bg-muted/80 hover:text-foreground"
            }`}
          >
            {type === "ALL" ? "All" : type.toLowerCase()}
          </button>
        ))}
      </div>

      {/* Feed list */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <FeedCard key={post.id} post={post} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-2xl">📭</span>
            <h3 className="text-sm font-semibold mt-2 text-foreground">No discussions found</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
              Try choosing a different category or create a new post to get started!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
