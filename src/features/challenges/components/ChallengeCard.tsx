"use client";

import React, { useState } from "react";
import { Trophy, FileDown, Check, ArrowRight } from "lucide-react";
import { Challenge } from "@/lib/mockData";
import { useMock } from "@/lib/mockStore";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface ChallengeCardProps {
  challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const { submitChallenge } = useMock();
  const [submission, setSubmission] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submission.trim()) return;
    submitChallenge(challenge.id, submission);
    setSubmission("");
    setIsOpen(false);
  };

  const getDifficultyColor = (diff: Challenge["difficulty"]) => {
    if (diff === "EASY") return "bg-green-500/10 text-green-600";
    if (diff === "MEDIUM") return "bg-orange-500/10 text-orange-600";
    return "bg-red-500/10 text-red-600";
  };

  return (
    <div className="border border-border bg-card text-card-foreground rounded-lg p-3 shadow-xs flex flex-col gap-2 font-sans">
      {/* Header Info */}
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1.5 font-semibold text-primary">
          <Trophy className="h-3.5 w-3.5" />
          <span className="font-bold text-orange-600">+{challenge.points} Points</span>
        </div>
        <div className="flex items-center gap-1">
          <span className={`px-1.5 py-0.5 rounded-sm text-[8px] font-bold uppercase tracking-wider ${getDifficultyColor(challenge.difficulty)}`}>
            {challenge.difficulty}
          </span>
          <span className={`px-1.5 py-0.5 rounded-sm text-[8px] font-bold uppercase tracking-wider ${
            challenge.status === "ACTIVE"
              ? "bg-green-500/10 text-green-600"
              : challenge.status === "UPCOMING"
              ? "bg-blue-500/10 text-blue-600"
              : "bg-muted text-muted-foreground"
          }`}>
            {challenge.status}
          </span>
        </div>
      </div>

      {/* Main Details */}
      <div className="space-y-0.5">
        <h3 className="text-xs font-bold text-foreground leading-snug">{challenge.title}</h3>
        <p className="text-[11px] text-muted-foreground leading-relaxed">
          {challenge.description}
        </p>
      </div>

      {/* Attachments Section */}
      {challenge.attachments && challenge.attachments.length > 0 && (
        <div className="flex flex-col gap-1 mt-1 border-t border-border/40 pt-2">
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">
            Attachments ({challenge.attachments.length})
          </span>
          <div className="flex flex-wrap gap-1">
            {challenge.attachments.map((file, idx) => (
              <a
                key={idx}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="flex items-center gap-1 text-[10px] bg-secondary text-secondary-foreground hover:underline px-2 py-0.5 rounded border border-border/50 shrink-0"
              >
                <FileDown className="h-3 w-3 text-muted-foreground" />
                <span>{file}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Footer Metrics & Submissions */}
      <div className="flex items-center justify-between mt-1 pt-1.5 border-t border-border/40 gap-4 text-[10px] text-muted-foreground">
        <span>{challenge.submissionCount} students completed</span>

        {challenge.memberSubmitted ? (
          <span className="flex items-center text-green-600 font-bold text-[10px] gap-0.5 select-none py-1">
            <Check className="h-3.5 w-3.5" />
            <span>Submitted</span>
          </span>
        ) : challenge.status === "ACTIVE" ? (
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger
              render={
                <Button
                  variant="default"
                  size="sm"
                  className="h-7 px-3 text-[10px] font-bold rounded-md active:scale-95 transition-transform"
                />
              }
            >
              Submit Solve
            </DialogTrigger>
            <DialogContent className="sm:max-w-[400px] rounded-lg p-4 font-sans">
              <DialogHeader>
                <DialogTitle className="text-sm font-bold">Submit Solution</DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  Provide your solution URL (Github, Drive, etc.) or write the answers below.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-3 mt-1">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">
                    Solution Submission
                  </span>
                  <Input
                    placeholder="e.g. https://github.com/username/project"
                    value={submission}
                    onChange={(e) => setSubmission(e.target.value)}
                    required
                    className="h-9 text-xs"
                  />
                </div>
                <DialogFooter className="pt-2 flex flex-row justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="h-8 px-3 text-xs"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="h-8 px-4 text-xs font-semibold">
                    Submit
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        ) : (
          <span className="text-[10px] py-1">Closed</span>
        )}
      </div>
    </div>
  );
}
