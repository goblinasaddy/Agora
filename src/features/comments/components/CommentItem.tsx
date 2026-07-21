"use client";

import React, { useState } from "react";
import { ArrowBigUp, ArrowBigDown, Reply } from "lucide-react";
import { Comment } from "@/lib/mockData";
import { useMock } from "@/lib/mockStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface CommentItemProps {
  comment: Comment;
  postId: string;
}

export default function CommentItem({ comment, postId }: CommentItemProps) {
  const { voteComment, addComment } = useMock();
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyText, setReplyText] = useState("");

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

  const handleUpvote = () => {
    voteComment(comment.id, 1);
  };

  const handleDownvote = () => {
    voteComment(comment.id, -1);
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    addComment(postId, comment.id, replyText);
    setReplyText("");
    setShowReplyForm(false);
  };

  return (
    <div className="flex flex-col gap-1.5 font-sans mt-2">
      {/* Comment Card */}
      <div className="border-l border-border/80 pl-3.5 space-y-1">
        {/* Comment Header */}
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground flex-wrap">
          <span className="font-bold text-foreground hover:underline cursor-pointer">
            u/{comment.author.profileSlug}
          </span>
          {comment.author.tags && (
            <span className="text-[8px] bg-secondary text-secondary-foreground font-extrabold uppercase px-1 rounded-xs tracking-wider">
              {comment.author.tags.branch}
            </span>
          )}
          <span>•</span>
          <span>{formatTime(comment.createdAt)}</span>
          {comment.author.role === "ADMIN" && (
            <span className="bg-primary/10 text-primary px-1 py-0.2 rounded-xs font-semibold text-[8px] tracking-wide scale-95 uppercase">
              MOD
            </span>
          )}
        </div>

        {/* Comment Content */}
        <p className="text-xs text-foreground/90 leading-relaxed break-words pr-2">
          {comment.content}
        </p>

        {/* Action Controls */}
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          {/* Votes */}
          <div className="flex items-center">
            <button
              onClick={handleUpvote}
              className={`p-1 rounded hover:bg-muted ${
                comment.myVote === 1 ? "text-orange-500" : ""
              }`}
              aria-label="Upvote comment"
            >
              <ArrowBigUp className="h-3.5 w-3.5 fill-current" />
            </button>
            <span className={`px-1 font-bold ${
              comment.myVote === 1 ? "text-orange-500" : comment.myVote === -1 ? "text-blue-500" : ""
            }`}>
              {comment.voteCount}
            </span>
            <button
              onClick={handleDownvote}
              className={`p-1 rounded hover:bg-muted ${
                comment.myVote === -1 ? "text-blue-500" : ""
              }`}
              aria-label="Downvote comment"
            >
              <ArrowBigDown className="h-3.5 w-3.5 fill-current" />
            </button>
          </div>

          <span>•</span>

          {/* Reply Toggle */}
          <button
            onClick={() => setShowReplyForm(!showReplyForm)}
            className="flex items-center gap-1 hover:text-foreground hover:bg-muted/40 px-2 py-1 rounded cursor-pointer"
          >
            <Reply className="h-3 w-3" />
            <span>Reply</span>
          </button>
        </div>

        {/* Inline Reply Form */}
        {showReplyForm && (
          <form onSubmit={handleReplySubmit} className="flex gap-2 items-center mt-2 max-w-md">
            <Input
              placeholder={`Reply to u/${comment.author.profileSlug}...`}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="h-8 text-xs rounded border-border flex-1"
              required
              autoFocus
            />
            <Button type="submit" size="sm" className="h-8 px-3 text-[10px] font-bold">
              Reply
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowReplyForm(false)}
              className="h-8 px-2 text-[10px]"
            >
              Cancel
            </Button>
          </form>
        )}
      </div>

      {/* Recursive Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="pl-3.5 flex flex-col gap-2.5">
          {comment.replies.map((reply) => (
            <CommentItem key={reply.id} comment={reply} postId={postId} />
          ))}
        </div>
      )}
    </div>
  );
}
