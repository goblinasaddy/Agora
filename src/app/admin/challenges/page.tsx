"use client";

import React, { useState } from "react";
import { useMock } from "@/lib/mockStore";
import { Button } from "@/components/ui/button";
import { Trophy, Sparkles, Clock } from "lucide-react";

export default function AdminChallenges() {
  const { challenges, addChallenge } = useMock();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [points, setPoints] = useState("100");
  const [difficulty, setDifficulty] = useState<"EASY" | "MEDIUM" | "HARD">("EASY");
  const [deadline, setDeadline] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !deadline) return;

    addChallenge({
      title,
      description,
      points: parseInt(points, 10) || 100,
      difficulty,
      deadline: new Date(deadline).toISOString(),
    });

    setTitle("");
    setDescription("");
    setPoints("100");
    setDifficulty("EASY");
    setDeadline("");
    setMessage("Challenge created successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="p-6 space-y-6 font-sans">
      <div className="space-y-0.5">
        <h1 className="text-base font-bold text-foreground">Manage Challenges</h1>
        <p className="text-xs text-muted-foreground">Publish hackathons, coding contests, or cultural challenges.</p>
      </div>

      {message && (
        <div className="bg-green-500/10 border border-green-500/20 text-green-700 text-xs font-bold p-3 rounded-lg flex items-center gap-2 select-none">
          <Sparkles className="h-4 w-4 text-green-600 animate-pulse" />
          <span>{message}</span>
        </div>
      )}

      {/* Challenge Form */}
      <form onSubmit={handleSubmit} className="border border-border/80 rounded-lg p-4 bg-background/50 space-y-3.5">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <Trophy className="h-3.5 w-3.5" />
          <span>New Contest Agenda</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2 space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Challenge Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Algo-Solve July Edition"
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Points Awarded</label>
            <input
              type="number"
              required
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              placeholder="100"
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Difficulty Tier</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
              className="w-full h-9 rounded-md border border-border bg-background px-2.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="EASY">EASY</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HARD">HARD</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-muted-foreground uppercase">Deadline</label>
            <input
              type="datetime-local"
              required
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full h-9 rounded-md border border-border bg-background px-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-muted-foreground uppercase">Challenge Outline</label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explain rules, expected outputs, links to coding sandboxes..."
            className="w-full rounded-md border border-border bg-background p-3 text-xs focus:ring-1 focus:ring-primary focus:outline-none leading-normal"
          />
        </div>

        <Button type="submit" variant="default" size="sm" className="w-full h-9 text-xs font-bold rounded-md active:scale-98 transition-transform cursor-pointer">
          Publish Challenge
        </Button>
      </form>

      {/* Directory list */}
      <div className="border border-border/80 rounded-lg p-4 bg-background/50 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
          <Clock className="h-3.5 w-3.5" />
          <span>Active Contests Directory ({challenges.length})</span>
        </div>

        <div className="divide-y divide-border/40 max-h-60 overflow-y-auto pr-1">
          {challenges.map((ch) => (
            <div key={ch.id} className="flex items-center justify-between py-2.5 text-xs">
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-foreground truncate">{ch.title}</span>
                <span className="text-[10px] text-muted-foreground mt-0.5">
                  Tier: {ch.difficulty} • Points: {ch.points} pts
                </span>
              </div>
              <span className="text-[10px] font-semibold text-muted-foreground shrink-0 bg-muted/65 border border-border/50 px-2 py-0.5 rounded-full">
                {ch.submissionCount} completes
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
