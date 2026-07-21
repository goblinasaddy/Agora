"use client";

import React from "react";
import Link from "next/link";
import { ArrowBigUp, ArrowBigDown, MessageSquare, Bookmark, Share2 } from "lucide-react";
import { Post } from "@/lib/mockData";
import { useMock } from "@/lib/mockStore";

import CommunityIcon from "@/features/communities/components/CommunityIcon";

interface FeedCardProps {
  post: Post;
}

export default function FeedCard({ post }: FeedCardProps) {
  const { votePost, toggleBookmarkPost } = useMock();

  // Helper to format date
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

  const handleUpvote = (e: React.MouseEvent) => {
    e.preventDefault();
    votePost(post.id, 1);
  };

  const handleDownvote = (e: React.MouseEvent) => {
    e.preventDefault();
    votePost(post.id, -1);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleBookmarkPost(post.id);
  };

  const primaryCommunity = post.communities[0];

  return (
    <div className="border border-border bg-card text-card-foreground rounded-lg p-3 shadow-xs hover:border-muted-foreground/30 transition-colors flex flex-col gap-2">
      {/* Meta header info */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5 font-sans">
          {primaryCommunity && (
            <Link
              href={`/c/${primaryCommunity.slug}`}
              className="flex items-center gap-1.5 font-semibold text-foreground hover:underline"
            >
              <CommunityIcon slug={primaryCommunity.slug} className="h-4 w-4 rounded-xs" />
              <span>c/{primaryCommunity.slug}</span>
            </Link>
          )}
          <span>•</span>
          <span>{formatTime(post.createdAt)}</span>
          {post.isCampusAnnouncement && (
            <>
              <span>•</span>
              <span className="bg-destructive/10 text-destructive dark:bg-destructive/20 px-1 py-0.5 rounded-sm font-semibold">
                ANNOUNCEMENT
              </span>
            </>
          )}
        </div>
        <span className="text-xs text-muted-foreground/80 flex items-center gap-1">
          by u/{post.author.profileSlug}
          {post.author.tags && (
            <span className="text-[8px] bg-secondary text-secondary-foreground font-extrabold uppercase px-1 rounded-xs tracking-wider">
              {post.author.tags.branch}
            </span>
          )}
        </span>
      </div>

      {/* Main content body */}
      <Link href={`/p/${post.id}`} className="block space-y-1">
        <h2 className="text-base font-bold leading-snug tracking-tight text-foreground hover:text-primary transition-colors">
          {post.title}
        </h2>
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed font-sans">
          {post.content}
        </p>

        {post.imageUrl && (
          <div className="relative mt-2 overflow-hidden rounded-md border border-border aspect-video bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.imageUrl}
              alt={post.title}
              className="object-cover w-full h-full"
            />
          </div>
        )}
      </Link>

      {/* Bottom controls bar - designed for thumb tapping */}
      <div className="flex items-center justify-between mt-1 pt-1 border-t border-border/40">
        {/* Vote controls */}
        <div className="flex items-center gap-0.5 bg-muted rounded-full p-0.5">
          <button
            onClick={handleUpvote}
            className={`p-1 rounded-full transition-colors ${
              post.myVote === 1
                ? "text-orange-500 bg-orange-500/10"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="Upvote"
          >
            <ArrowBigUp className="h-4.5 w-4.5 fill-current" />
          </button>
          <span className={`text-[11px] font-bold px-1.5 min-w-[20px] text-center ${
            post.myVote === 1 ? "text-orange-500" : post.myVote === -1 ? "text-blue-500" : "text-foreground"
          }`}>
            {post.voteCount}
          </span>
          <button
            onClick={handleDownvote}
            className={`p-1 rounded-full transition-colors ${
              post.myVote === -1
                ? "text-blue-500 bg-blue-500/10"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="Downvote"
          >
            <ArrowBigDown className="h-4.5 w-4.5 fill-current" />
          </button>
        </div>

        {/* Comment count trigger */}
        <Link
          href={`/p/${post.id}`}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground hover:bg-muted py-1 px-3.5 rounded-full transition-colors text-[11px] font-medium"
        >
          <MessageSquare className="h-4 w-4" />
          <span>{post.commentCount}</span>
        </Link>

        {/* Bookmark and Share */}
        <div className="flex items-center gap-0.5">
          <button
            onClick={handleBookmark}
            className={`p-1.5 rounded-full transition-colors ${
              post.isBookmarked
                ? "text-yellow-500 bg-yellow-500/10"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
            aria-label="Bookmark post"
          >
            <Bookmark className="h-4 w-4 fill-current" />
          </button>
          <button
            className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Share post"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
