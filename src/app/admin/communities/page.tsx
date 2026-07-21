"use client";

import React, { useState } from "react";
import { useMock } from "@/lib/mockStore";
import { Button } from "@/components/ui/button";
import { PlusCircle, Info, Sparkles } from "lucide-react";

export default function AdminCommunities() {
  const { communities, addCommunity } = useMock();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [icon, setIcon] = useState("🏷️");
  const [category, setCategory] = useState("ACADEMIC");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug) return;

    addCommunity({
      name,
      slug: slug.toLowerCase().replace(/\s+/g, "-"),
      icon,
      category,
      description,
    });

    setName("");
    setSlug("");
    setIcon("🏷️");
    setDescription("");
    setMessage("Community created successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="p-6 space-y-6 font-sans">
      <div className="space-y-0.5">
        <h1 className="text-base font-bold text-foreground">Manage Communities</h1>
        <p className="text-xs text-muted-foreground">Register new student clubs, placement cells, or interest portals.</p>
      </div>

      {/* Success Notification */}
      {message && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-700 text-xs font-bold p-3 rounded-lg flex items-center gap-2 select-none">
          <Sparkles className="h-4 w-4 text-green-600 animate-pulse" />
          <span>{message}</span>
        </div>
      )}

      {/* Create Form Card */}
      <form onSubmit={handleSubmit} className="border border-border/80 rounded-lg p-4 bg-background/50 space-y-3.5">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <PlusCircle className="h-3.5 w-3.5" />
          <span>New Community Details</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Club Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""));
              }}
              placeholder="e.g. AI Innovation Labs"
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Slug (URL identifier)</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="e.g. ai-labs"
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Display Emoji Icon</label>
            <input
              type="text"
              required
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              placeholder="e.g. 🤖"
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Grouping Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-9 rounded-md border border-border bg-background px-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="ACADEMIC">ACADEMIC</option>
              <option value="CLUBS">CLUBS</option>
              <option value="SPORTS">SPORTS</option>
              <option value="CULTURAL">CULTURAL</option>
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-muted-foreground uppercase">Description Profile</label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Introduce this club, its coordinators, meeting structures, or goals..."
            className="w-full rounded-md border border-border bg-background p-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none leading-normal"
          />
        </div>

        <Button type="submit" variant="default" size="sm" className="w-full h-9 text-xs font-bold rounded-md active:scale-98 transition-transform cursor-pointer">
          Register Community
        </Button>
      </form>

      {/* Communities Directory List */}
      <div className="border border-border/80 rounded-lg p-4 bg-background/50 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <Info className="h-3.5 w-3.5" />
          <span>Active Registry Directory ({communities.length})</span>
        </div>

        <div className="divide-y divide-border/40 max-h-60 overflow-y-auto pr-1">
          {communities.map((comm) => (
            <div key={comm.id} className="flex items-center justify-between py-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-base shrink-0">{comm.icon}</span>
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-foreground">{comm.name}</span>
                  <span className="text-[10px] text-muted-foreground font-mono leading-none mt-0.5">
                    c/{comm.slug} • {comm.category}
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-muted-foreground bg-muted/65 border border-border/50 px-2 py-0.5 rounded-full shrink-0">
                {comm.memberCount} members
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
