"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMock } from "@/lib/mockStore";
import FeedCard from "@/features/feed/components/FeedCard";
import EventCard from "@/features/events/components/EventCard";
import ChallengeCard from "@/features/challenges/components/ChallengeCard";
import ResourceCard from "@/features/resources/components/ResourceCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCheck, Plus, Check, PlusCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import CommunityIcon from "@/features/communities/components/CommunityIcon";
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
import Link from "next/link";

export default function CommunityDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { slug } = params as { slug: string };
  const {
    communities,
    posts,
    events,
    challenges,
    resources,
    joinedSlugs,
    joinCommunity,
    leaveCommunity,
    addResource,
  } = useMock();

  // Find the community
  const community = communities.find((c) => c.slug === slug);

  // States for Add Resource dialog
  const [resTitle, setResTitle] = useState("");
  const [resDesc, setResDesc] = useState("");
  const [resUrl, setResUrl] = useState("");
  const [resCat, setResCat] = useState<"Link" | "PDF" | "Roadmap" | "Github" | "Drive">("Link");
  const [isResOpen, setIsResOpen] = useState(false);

  if (!community) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center min-h-[300px]">
        <h3 className="text-sm font-semibold">Community not found</h3>
        <Link href="/c" className="text-xs text-primary underline mt-2">
          Back to all communities
        </Link>
      </div>
    );
  }

  const isJoined = joinedSlugs.includes(community.slug);

  // Filter content
  const communityPosts = posts.filter((p) => p.communities.some((c) => c.id === community.id));
  const communityEvents = events.filter((e) => e.communityId === community.id);
  const communityChallenges = challenges.filter((ch) => ch.communityId === community.id);
  const communityResources = resources.filter((r) => r.communityId === community.id);

  const handleToggleJoin = () => {
    if (isJoined) {
      leaveCommunity(community.slug);
    } else {
      joinCommunity(community.slug);
    }
  };

  const handleAddResourceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTitle || !resUrl) return;
    addResource(community.id, {
      title: resTitle,
      description: resDesc || null,
      url: resUrl,
      category: resCat,
    });
    setResTitle("");
    setResDesc("");
    setResUrl("");
    setResCat("Link");
    setIsResOpen(false);
  };

  return (
    <div className="flex flex-col w-full min-h-0 bg-background font-sans">
      {/* Banner */}
      <div
        className="h-20 w-full shrink-0 relative flex items-end px-4 pb-2"
        style={{ background: community.banner || "#475569" }}
      >
        <button
          onClick={() => router.back()}
          className="absolute top-2 left-2 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>

      {/* Meta Header */}
      <div className="px-4 py-3 border-b border-border/60 space-y-2 shrink-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex gap-2">
            <CommunityIcon slug={community.slug} className="h-10 w-10 rounded-md shrink-0 shadow-xs" />
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <h1 className="text-sm font-bold text-foreground leading-tight">
                  {community.name}
                </h1>
                {community.isOfficial && (
                  <ShieldCheck className="h-4 w-4 text-blue-500 fill-blue-500/10 shrink-0" />
                )}
              </div>
              <span className="text-[10px] text-muted-foreground">
                c/{community.slug} • {community.memberCount} members
              </span>
            </div>
          </div>

          <Button
            variant={isJoined ? "secondary" : "default"}
            size="sm"
            onClick={handleToggleJoin}
            className="h-7 px-3 text-[10px] font-bold rounded-md active:scale-95 transition-transform"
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
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed">
          {community.description}
        </p>
      </div>

      {/* Tabs Menu */}
      <Tabs defaultValue="discussion" className="flex-1 flex flex-col min-h-0">
        <TabsList className="w-full h-9 p-0 bg-muted/30 border-b border-border/60 rounded-none justify-start overflow-x-auto scrollbar-none px-4 shrink-0 gap-3">
          {(["discussion", "events", "challenges", "resources", "members"] as const).map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab}
              className="h-9 px-1 bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary text-[10px] font-bold tracking-tight uppercase rounded-none border-b-2 border-transparent transition-all shrink-0"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="flex-1 overflow-y-auto p-4 min-h-0 scrollbar-none">
          {/* Discussion Tab */}
          <TabsContent value="discussion" className="m-0 space-y-3 outline-none">
            {communityPosts.length > 0 ? (
              communityPosts.map((post) => <FeedCard key={post.id} post={post} />)
            ) : (
              <div className="text-center py-12">
                <span className="text-2xl">💬</span>
                <p className="text-xs font-semibold mt-2 text-foreground">No discussions yet</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Be the first to ask or share here!</p>
              </div>
            )}
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="m-0 space-y-3 outline-none">
            {communityEvents.length > 0 ? (
              communityEvents.map((evt) => <EventCard key={evt.id} event={evt} />)
            ) : (
              <div className="text-center py-12">
                <span className="text-2xl">📅</span>
                <p className="text-xs font-semibold mt-2 text-foreground">No events planned</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Check back later for workshops and matches.</p>
              </div>
            )}
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges" className="m-0 space-y-3 outline-none">
            {communityChallenges.length > 0 ? (
              communityChallenges.map((ch) => <ChallengeCard key={ch.id} challenge={ch} />)
            ) : (
              <div className="text-center py-12">
                <span className="text-2xl">🏆</span>
                <p className="text-xs font-semibold mt-2 text-foreground">No active contests</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Check back soon for tournaments or hackathons!</p>
              </div>
            )}
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" className="m-0 space-y-3 outline-none">
            <div className="flex items-center justify-between pb-2 border-b border-border/40 shrink-0">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                Drive & Links ({communityResources.length})
              </span>

              {/* Add Resource Trigger */}
              <Dialog open={isResOpen} onOpenChange={setIsResOpen}>
                <DialogTrigger
                  render={
                    <button className="flex items-center gap-1 text-[10px] font-bold text-primary hover:underline bg-transparent border-0 p-0 cursor-pointer" />
                  }
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span>Add Link</span>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] rounded-lg p-4 font-sans">
                  <DialogHeader>
                    <DialogTitle className="text-sm font-bold">Add Resource Link</DialogTitle>
                    <DialogDescription className="text-xs text-muted-foreground">
                      Share PDFs, repositories, or roadmaps with this community.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddResourceSubmit} className="space-y-3 mt-1">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">Resource Title</span>
                      <Input
                        placeholder="e.g. Operating Systems Cheat Sheet"
                        value={resTitle}
                        onChange={(e) => setResTitle(e.target.value)}
                        required
                        className="h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">Resource URL</span>
                      <Input
                        placeholder="e.g. https://drive.google.com/..."
                        value={resUrl}
                        onChange={(e) => setResUrl(e.target.value)}
                        required
                        className="h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">Description (Optional)</span>
                      <Input
                        placeholder="Brief summary..."
                        value={resDesc}
                        onChange={(e) => setResDesc(e.target.value)}
                        className="h-9 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase">Category</span>
                      <select
                        value={resCat}
                        onChange={(e) => setResCat(e.target.value as any)}
                        className="w-full h-9 rounded-md border border-border bg-background px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
                      >
                        <option value="Link">Web Link</option>
                        <option value="PDF">Syllabus / PDF</option>
                        <option value="Roadmap">Study Roadmap</option>
                        <option value="Github">GitHub Code</option>
                        <option value="Drive">Google Drive</option>
                      </select>
                    </div>
                    <DialogFooter className="pt-2 flex flex-row justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsResOpen(false)}
                        className="h-8 px-3 text-xs"
                      >
                        Cancel
                      </Button>
                      <Button type="submit" className="h-8 px-4 text-xs font-semibold">
                        Add Link
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {communityResources.length > 0 ? (
              communityResources.map((res) => <ResourceCard key={res.id} resource={res} />)
            ) : (
              <div className="text-center py-12">
                <span className="text-2xl">🔗</span>
                <p className="text-xs font-semibold mt-2 text-foreground">No resources uploaded</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Click "Add Link" to share folders or guides.</p>
              </div>
            )}
          </TabsContent>

          {/* Members Tab */}
          <TabsContent value="members" className="m-0 outline-none">
            <div className="space-y-4">
              {/* Moderators section */}
              <div>
                <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                  Moderators & Admins
                </h3>
                <div className="divide-y divide-border/60">
                  {/* Lead Moderator */}
                  <div className="flex items-center gap-2.5 py-2">
                    <span className="h-7 w-7 rounded-full bg-muted flex items-center justify-center text-xs select-none shrink-0 font-bold border border-border">
                      👑
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-foreground">Priya Sharma</span>
                      <span className="text-[9px] text-primary font-semibold">AI Lead / Moderator</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Members section */}
              <div>
                <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
                  Top Contributors
                </h3>
                <div className="divide-y divide-border/60">
                  <div className="flex items-center gap-2.5 py-2">
                    <span className="h-7 w-7 rounded-full bg-muted flex items-center justify-center text-xs select-none shrink-0 font-bold border border-border">
                      ⚡
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-foreground">Aditya Kumar Singh</span>
                      <span className="text-[9px] text-muted-foreground">420 Contribution score</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 py-2">
                    <span className="h-7 w-7 rounded-full bg-muted flex items-center justify-center text-xs select-none shrink-0 font-bold border border-border">
                      🥈
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-foreground">Kabir Singh</span>
                      <span className="text-[9px] text-muted-foreground">310 Contribution score</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
