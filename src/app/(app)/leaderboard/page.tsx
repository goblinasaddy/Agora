"use client";

import React, { useState } from "react";
import { useMock } from "@/lib/mockStore";
import { mockProfiles } from "@/lib/mockData";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, ArrowUp, ArrowDown, Minus, Info, X, Award, Medal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCORING_RULES } from "@/features/profile/utils/scoring";

export default function LeaderboardPage() {
  const { currentUser } = useMock();
  const [activeTab, setActiveTab] = useState<"MONTH" | "SEMESTER" | "ALL_TIME">("ALL_TIME");
  const [showCalculationModal, setShowCalculationModal] = useState(false);

  // Retrieve current profiles (ensuring currentUser is synchronized)
  const allProfiles = [
    currentUser,
    ...mockProfiles.filter((p) => p.id !== currentUser.id),
  ];

  // Simulated ranking data generator
  const getRankedData = () => {
    switch (activeTab) {
      case "MONTH":
        // Simulated month scores
        return allProfiles
          .map((p) => {
            let score = 50;
            let change: "UP" | "DOWN" | "STABLE" = "STABLE";
            let changeVal = 0;

            if (p.profileSlug === "priya-sharma") { score = 340; change = "UP"; changeVal = 1; }
            else if (p.profileSlug === "aditya-singh") { score = 280; change = "UP"; changeVal = 2; }
            else if (p.profileSlug === "sara-khan") { score = 150; change = "DOWN"; changeVal = 1; }
            else if (p.profileSlug === "kabir-singh") { score = 110; change = "STABLE"; }
            else if (p.profileSlug === "neil-verma") { score = 90; change = "DOWN"; changeVal = 3; }
            else if (p.profileSlug === "rohan-das") { score = 60; change = "UP"; changeVal = 1; }

            return { ...p, currentScore: score, change, changeVal };
          })
          .sort((a, b) => b.currentScore - a.currentScore);

      case "SEMESTER":
        // Simulated semester scores
        return allProfiles
          .map((p) => {
            let score = 150;
            let change: "UP" | "DOWN" | "STABLE" = "STABLE";
            let changeVal = 0;

            if (p.profileSlug === "neil-verma") { score = 850; change = "STABLE"; }
            else if (p.profileSlug === "priya-sharma") { score = 610; change = "UP"; changeVal = 1; }
            else if (p.profileSlug === "sara-khan") { score = 410; change = "DOWN"; changeVal = 1; }
            else if (p.profileSlug === "aditya-singh") { score = 390; change = "STABLE"; }
            else if (p.profileSlug === "kabir-singh") { score = 240; change = "STABLE"; }
            else if (p.profileSlug === "rohan-das") { score = 90; change = "UP"; changeVal = 2; }

            return { ...p, currentScore: score, change, changeVal };
          })
          .sort((a, b) => b.currentScore - a.currentScore);

      case "ALL_TIME":
      default:
        // Sorted strictly by actual mock contribution scores
        return allProfiles
          .map((p) => ({
            ...p,
            currentScore: p.contributionScore,
            change: "STABLE" as const,
            changeVal: 0,
          }))
          .sort((a, b) => b.currentScore - a.currentScore);
    }
  };

  const rankedUsers = getRankedData();

  return (
    <div className="flex flex-col w-full min-h-0 bg-background font-sans p-4 gap-4">
      {/* Title Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight flex items-center gap-1.5">
            <Trophy className="h-5 w-5 text-yellow-500 fill-yellow-500/10" />
            <span>Leaderboard</span>
          </h1>
        </div>

        <button
          onClick={() => setShowCalculationModal(true)}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline bg-primary/5 px-2.5 py-1 rounded-md border border-primary/20 transition-all cursor-pointer"
        >
          <Info className="h-3.5 w-3.5" />
          <span>How is my rating calculated?</span>
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex bg-muted p-0.5 rounded-lg shrink-0 h-9">
        {(["MONTH", "SEMESTER", "ALL_TIME"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 text-xs font-bold rounded-md transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "MONTH" ? "This Month" : tab === "SEMESTER" ? "This Semester" : "All Time"}
          </button>
        ))}
      </div>

      {/* Leaderboard Table / Feed */}
      <div className="flex-1 overflow-y-auto border border-border/80 rounded-lg bg-card/20 shadow-xs p-1 scrollbar-none space-y-1.5">
        {rankedUsers.map((user, idx) => {
          const rank = idx + 1;
          const isCurrentUser = user.id === currentUser.id;

          // Rank badge styling
          let rankBadge = (
            <span className="text-xs font-bold text-muted-foreground/80 w-5 text-center">{rank}</span>
          );
          if (rank === 1) {
            rankBadge = <Medal className="h-5 w-5 text-yellow-500 fill-yellow-500/10 shrink-0" />;
          } else if (rank === 2) {
            rankBadge = <Medal className="h-5 w-5 text-slate-400 fill-slate-400/10 shrink-0" />;
          } else if (rank === 3) {
            rankBadge = <Medal className="h-5 w-5 text-amber-600 fill-amber-600/10 shrink-0" />;
          }

          // Movement indicator styling
          let movementIndicator = <Minus className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />;
          if (user.change === "UP") {
            movementIndicator = (
              <span className="flex items-center text-green-600 font-bold text-[9px] gap-0.5 shrink-0">
                <ArrowUp className="h-3 w-3 fill-green-600/10" />
                {user.changeVal > 0 ? user.changeVal : ""}
              </span>
            );
          } else if (user.change === "DOWN") {
            movementIndicator = (
              <span className="flex items-center text-destructive font-bold text-[9px] gap-0.5 shrink-0">
                <ArrowDown className="h-3 w-3 fill-destructive/10" />
                {user.changeVal > 0 ? user.changeVal : ""}
              </span>
            );
          }

          return (
            <div
              key={user.id}
              className={`flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border transition-all gap-3 ${
                isCurrentUser
                  ? "bg-primary/5 border-primary/40 ring-1 ring-primary/10 shadow-xs"
                  : "bg-card border-border/60 hover:border-muted-foreground/20"
              }`}
            >
              {/* Left Details block */}
              <div className="flex items-center gap-3 min-w-0">
                {/* Position indicators */}
                <div className="flex flex-col items-center gap-0.5 w-8 shrink-0 select-none">
                  {rankBadge}
                  <span className="text-[8px] leading-none text-muted-foreground/80">{movementIndicator}</span>
                </div>

                {/* Avatar image */}
                <Avatar className="h-10 w-10 border border-border shrink-0 shadow-xs">
                  <AvatarImage src={user.avatarUrl || ""} alt={user.fullName} />
                  <AvatarFallback className="text-[10px] font-bold font-mono">
                    {user.fullName.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                {/* User credential naming */}
                <div className="flex flex-col min-w-0 gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-foreground truncate leading-none">
                      {user.fullName}
                    </span>
                    {isCurrentUser && (
                      <span className="text-[8px] bg-primary text-primary-foreground font-black uppercase tracking-wider px-1 rounded-xs">
                        You
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-muted-foreground truncate leading-none">
                    u/{user.profileSlug}
                  </span>

                  {/* Identity tags inside user rows */}
                  {user.tags && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      <span className="px-1.5 py-0.2 rounded-full text-[8px] font-black bg-primary/10 text-primary uppercase tracking-wider">
                        {user.tags.academicYear}
                      </span>
                      <span className="px-1.5 py-0.2 rounded-full text-[8px] font-black bg-blue-500/10 text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        {user.tags.branch}
                      </span>
                      {user.tags.languages.slice(0, 2).map((lang) => (
                        <span
                          key={lang}
                          className="px-1.5 py-0.2 rounded-full text-[8px] font-bold bg-muted text-muted-foreground border border-border/60"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right points count block */}
              <div className="flex items-center justify-end sm:text-right shrink-0 border-t border-border/40 sm:border-0 pt-2 sm:pt-0">
                <div className="flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-orange-500 fill-orange-500/10 shrink-0" />
                  <span className="text-sm font-extrabold text-foreground leading-none">
                    {user.currentScore.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                    pts
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* RATING CALCULATION DESCRIPTION MODAL */}
      {showCalculationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg bg-card text-card-foreground border border-border rounded-xl shadow-lg p-5 flex flex-col gap-4 max-h-[85vh] overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
              <h2 className="text-sm font-extrabold flex items-center gap-1.5 tracking-tight">
                <Trophy className="h-4.5 w-4.5 text-yellow-500 fill-yellow-500/10" />
                <span>Contribution Score Ledger</span>
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCalculationModal(false)}
                className="h-8 w-8 p-0 hover:bg-muted cursor-pointer rounded-full"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Explanatory introduction */}
            <p className="text-xs text-muted-foreground leading-relaxed">
              Agora is campus-first, not gamified. Your contribution score represents actual academic and student community participations, helping you build college authority and trust.
            </p>

            {/* Score matrix table */}
            <div className="flex-1 overflow-y-auto pr-1">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-border/60 text-muted-foreground font-bold uppercase text-[9px] tracking-wider">
                    <th className="py-2">Activity Trigger</th>
                    <th className="py-2 text-right">Points Weight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 font-sans">
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Create Account / Register Workspace</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.ACCOUNT_CREATED}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Complete Setup & Onboarding Info</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.COMPLETE_PROFILE}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Join Student Club / Community</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.JOIN_COMMUNITY}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Publish Discussion Post</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.CREATE_DISCUSSION}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Publish Question Post</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.CREATE_QUESTION}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Publish Student Poll</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.CREATE_POLL}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Share Academic Resource File</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.CREATE_RESOURCE}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Receive Discussion Upvote</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.RECEIVE_UPVOTE}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Receive Downvote Warning</td>
                    <td className="py-2 text-right font-extrabold text-destructive">{SCORING_RULES.RECEIVE_DOWNVOTE}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Upvote Useful Contributions</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.GIVE_UPVOTE}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Publish Feed Comment</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.COMMENT}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Reply to comment thread</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.REPLY}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Marked as Helpful Reply solve</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.HELPFUL_REPLY}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">RSVP & Participate in Campus Event</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.PARTICIPATE_EVENT}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Host/Organize Club Event (Admins)</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.ORGANIZE_EVENT}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Submit Challenge Solve</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.PARTICIPATE_CHALLENGE}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Complete Challenge Solution Solve</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.COMPLETE_CHALLENGE}</td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="py-2 font-medium">Win Challenge Prize Placement</td>
                    <td className="py-2 text-right font-extrabold text-green-600">+{SCORING_RULES.WIN_CHALLENGE}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-border/60 pt-3">
              <Button onClick={() => setShowCalculationModal(false)} className="w-full text-xs font-bold h-9 cursor-pointer">
                I Understand
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
