"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useMock } from "@/lib/mockStore";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { PostType } from "@/lib/mockData";
import { Check } from "lucide-react";

export default function CreatePostPage() {
  const router = useRouter();
  const { communities, createPost } = useMock();

  // Form states
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<PostType>("DISCUSSION");
  const [selectedComms, setSelectedComms] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState("");

  const handleToggleCommunity = (slug: string) => {
    setSelectedComms((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= 3) {
        // Enforce maximum 3 selection limit
        return prev;
      }
      return [...prev, slug];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || selectedComms.length === 0) return;

    createPost({
      title,
      content,
      type,
      communitySlugs: selectedComms,
      imageUrl: imageUrl.trim() || null,
    });

    // Reset and redirect
    router.push("/");
  };

  return (
    <div className="flex flex-col w-full min-h-0 bg-background p-4 gap-4 font-sans">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold tracking-tight">Create Post</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Share your thoughts, ask questions, or link resources across campus.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4 overflow-y-auto pr-0.5 scrollbar-none">
        {/* Post Type Selector */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
            Post Category
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {(["DISCUSSION", "QUESTION", "POLL", "RESOURCE"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`py-2 rounded-md border text-[10px] font-bold uppercase transition-all ${
                  type === t
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted text-muted-foreground border-border hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                {t.toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
            Title
          </span>
          <Input
            placeholder="What is on your mind?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="h-9 text-xs rounded-md"
          />
        </div>

        {/* Content */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
            Content Details
          </span>
          <Textarea
            placeholder="Write your discussion details, code snippets, or question descriptions here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={5}
            className="text-xs rounded-md resize-none"
          />
        </div>

        {/* Optional Image URL */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
            Optional Image Link
          </span>
          <Input
            placeholder="https://images.unsplash.com/..."
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="h-9 text-xs rounded-md"
          />
        </div>

        {/* Choose Communities - Chips Selection (Max 3) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              Publish to Communities
            </span>
            <span className="text-[9px] text-muted-foreground">
              {selectedComms.length}/3 selected
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 py-1">
            {communities.map((comm) => {
              const isSelected = selectedComms.includes(comm.slug);
              return (
                <button
                  key={comm.slug}
                  type="button"
                  onClick={() => handleToggleCommunity(comm.slug)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    isSelected
                      ? "bg-primary/10 text-primary border-primary font-semibold"
                      : "bg-muted text-muted-foreground border-border hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  <span>{comm.icon}</span>
                  <span>{comm.name}</span>
                  {isSelected && <Check className="h-3 w-3 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-2">
          <Button
            type="submit"
            disabled={!title.trim() || !content.trim() || selectedComms.length === 0}
            className="w-full h-9 text-xs font-bold rounded-md active:scale-98 transition-transform"
          >
            Publish Discussion
          </Button>
        </div>
      </form>
    </div>
  );
}
