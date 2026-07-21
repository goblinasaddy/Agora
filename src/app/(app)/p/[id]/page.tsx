"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMock } from "@/lib/mockStore";
import CommentItem from "@/features/comments/components/CommentItem";
import { ArrowLeft, ArrowBigUp, ArrowBigDown, Bookmark, Share2, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params as { id: string };
  const { posts, getPostComments, addComment, votePost, toggleBookmarkPost } = useMock();

  const post = posts.find((p) => p.id === id);
  const postComments = getPostComments(id || "");

  // Local state for poll vote (so we don't have to overengineer mockStore immediately)
  const [votedOptionId, setVotedOptionId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState("");

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center min-h-[300px]">
        <h3 className="text-sm font-semibold">Discussion not found</h3>
        <button onClick={() => router.back()} className="text-xs text-primary underline mt-2 cursor-pointer">
          Go back
        </button>
      </div>
    );
  }

  const handleUpvote = () => {
    votePost(post.id, 1);
  };

  const handleDownvote = () => {
    votePost(post.id, -1);
  };

  const handleBookmark = () => {
    toggleBookmarkPost(post.id);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(post.id, null, commentInput);
    setCommentInput("");
  };

  const handlePollVote = (optionId: string) => {
    if (votedOptionId) return; // Only allow one vote
    setVotedOptionId(optionId);
  };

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

  return (
    <div className="flex flex-col w-full min-h-0 bg-background font-sans">
      {/* Header Bar */}
      <div className="sticky top-0 z-30 flex h-10 w-full items-center border-b border-border bg-background/80 px-2 backdrop-blur-md shrink-0">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1 text-[11px] font-bold text-muted-foreground hover:text-foreground p-1.5 rounded cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none">
        {/* Main Post Card */}
        <div className="space-y-3">
          {/* Post Header */}
          <div className="flex items-center justify-between text-[10px] text-muted-foreground">
            <div className="flex items-center gap-1.5 font-sans">
              {post.communities.map((comm) => (
                <span
                  key={comm.slug}
                  className="bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded font-bold uppercase tracking-tight scale-95"
                >
                  c/{comm.slug}
                </span>
              ))}
              <span>•</span>
              <span>{formatTime(post.createdAt)}</span>
            </div>
            <span>by u/{post.author.profileSlug}</span>
          </div>

          {/* Post Content */}
          <div className="space-y-2">
            <h1 className="text-base font-extrabold leading-snug tracking-tight text-foreground">
              {post.title}
            </h1>
            <p className="text-xs text-foreground/90 whitespace-pre-wrap leading-relaxed font-sans">
              {post.content}
            </p>

            {post.imageUrl && (
              <div className="relative mt-3 overflow-hidden rounded-lg border border-border aspect-video bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.imageUrl} alt={post.title} className="object-cover w-full h-full" />
              </div>
            )}
          </div>

          {/* Poll Component */}
          {post.type === "POLL" && post.pollOptions && (
            <div className="mt-3 bg-muted/40 p-3 rounded-lg border border-border/80 space-y-2">
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
                Community Poll
              </span>
              <div className="space-y-1.5">
                {post.pollOptions.map((opt) => {
                  const isVoted = votedOptionId === opt.id;
                  const totalVotes = post.pollOptions!.reduce((acc, o) => acc + o.voteCount, 0) + (votedOptionId ? 1 : 0);
                  const displayVotes = opt.voteCount + (isVoted ? 1 : 0);
                  const percentage = totalVotes > 0 ? Math.round((displayVotes / totalVotes) * 100) : 0;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handlePollVote(opt.id)}
                      disabled={votedOptionId !== null}
                      className="relative w-full text-left p-2.5 rounded border border-border/60 hover:bg-muted text-xs overflow-hidden transition-colors flex items-center justify-between cursor-pointer"
                    >
                      {votedOptionId !== null && (
                        <div
                          className={`absolute left-0 top-0 bottom-0 transition-all ${
                            isVoted ? "bg-primary/10" : "bg-muted-foreground/5"
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      )}
                      <span className="relative font-semibold z-10">{opt.option}</span>
                      {votedOptionId !== null && (
                        <span className="relative z-10 text-[10px] font-bold text-muted-foreground">
                          {percentage}% ({displayVotes})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Post Controls */}
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/40">
            {/* Votes */}
            <div className="flex items-center gap-0.5 bg-muted rounded-full p-0.5">
              <button
                onClick={handleUpvote}
                className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                  post.myVote === 1
                    ? "text-orange-500 bg-orange-500/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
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
                className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                  post.myVote === -1
                    ? "text-blue-500 bg-blue-500/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ArrowBigDown className="h-4.5 w-4.5 fill-current" />
              </button>
            </div>

            {/* Comment Counter */}
            <div className="flex items-center gap-1.5 text-muted-foreground text-[11px] font-medium py-1">
              <MessageSquare className="h-4 w-4" />
              <span>{post.commentCount} comments</span>
            </div>

            {/* Bookmark & Share */}
            <div className="flex items-center gap-0.5">
              <button
                onClick={handleBookmark}
                className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                  post.isBookmarked
                    ? "text-yellow-500 bg-yellow-500/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Bookmark className="h-4 w-4 fill-current" />
              </button>
              <button className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer">
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Comment Entry Form */}
        <form onSubmit={handleCommentSubmit} className="flex gap-2 items-center border-t border-border/60 pt-3">
          <Input
            placeholder="Write a comment..."
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            required
            className="h-9 text-xs rounded-md border-border"
          />
          <Button type="submit" size="icon" className="h-9 w-9 shrink-0 rounded-md active:scale-95 transition-transform">
            <Send className="h-4 w-4" />
          </Button>
        </form>

        {/* Comments Section / Tree */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            Discussion Thread
          </span>
          <div className="space-y-4 mt-2">
            {postComments.length > 0 ? (
              postComments.map((comment) => (
                <CommentItem key={comment.id} comment={comment} postId={post.id} />
              ))
            ) : (
              <div className="text-center py-6 text-muted-foreground text-xs font-sans">
                No replies yet. Start the conversation!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
