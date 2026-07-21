"use client";

import React, { useState } from "react";
import { useMock } from "@/lib/mockStore";
import FeedCard from "@/features/feed/components/FeedCard";
import {
  Github,
  Linkedin,
  Globe,
  Twitter,
  Instagram,
  Trophy,
  Award,
  Calendar,
  MessageSquare,
  Edit2,
  X,
  Check,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AvatarPicker from "@/features/profile/components/AvatarPicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const LANGUAGES_LIST = ["Python", "Java", "C++", "JavaScript", "Rust", "Go", "Kotlin"];
const BRANCHES_LIST = ["AI", "CSE", "IT", "ECE", "MBA", "MECH", "CIVIL", "MCA", "DESIGN"];
const ACADEMIC_YEARS = ["First Year", "Second Year", "Third Year", "Fourth Year", "Alumni"];

export default function ProfilePage() {
  const { currentUser, updateCurrentUserProfile, posts } = useMock();
  const [isEditing, setIsEditing] = useState(false);

  // Editing form states
  const [fullName, setFullName] = useState(currentUser.fullName);
  const [degree, setDegree] = useState(currentUser.degree);
  const [gradYear, setGradYear] = useState(currentUser.graduationYear);
  const [bio, setBio] = useState(currentUser.bio || "");
  const [githubUrl, setGithubUrl] = useState(currentUser.githubUrl || "");
  const [linkedinUrl, setLinkedinUrl] = useState(currentUser.linkedinUrl || "");
  const [websiteUrl, setWebsiteUrl] = useState(currentUser.websiteUrl || "");
  
  // Avatar & Tag States
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl || "https://api.dicebear.com/7.x/adventurer/svg?seed=aditya");
  const [academicYear, setAcademicYear] = useState(currentUser.tags?.academicYear || "Third Year");
  const [branchTag, setBranchTag] = useState(currentUser.tags?.branch || "CSE");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(currentUser.tags?.languages || ["JavaScript"]);

  // Filter posts published by this user
  const userPosts = posts.filter((p) => p.authorId === currentUser.id);

  const handleToggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) => {
      if (prev.includes(lang)) {
        return prev.filter((l) => l !== lang);
      }
      if (prev.length >= 3) {
        return prev; // Limit to 3 languages
      }
      return [...prev, lang];
    });
  };

  const handleSave = () => {
    if (!fullName.trim() || !degree.trim()) {
      alert("Name and Degree are required.");
      return;
    }
    if (selectedLanguages.length > 3) {
      alert("Select up to 3 languages.");
      return;
    }

    let numYear = 3;
    if (academicYear === "First Year") numYear = 1;
    else if (academicYear === "Second Year") numYear = 2;
    else if (academicYear === "Third Year") numYear = 3;
    else if (academicYear === "Fourth Year") numYear = 4;
    else if (academicYear === "Alumni") numYear = 5;

    updateCurrentUserProfile({
      fullName,
      degree,
      year: numYear,
      graduationYear: Number(gradYear),
      bio: bio.trim() || null,
      githubUrl: githubUrl.trim() || null,
      linkedinUrl: linkedinUrl.trim() || null,
      websiteUrl: websiteUrl.trim() || null,
      avatarUrl,
      tags: {
        academicYear,
        branch: branchTag,
        languages: selectedLanguages,
      },
    });

    setIsEditing(false);
  };

  // Social link rendering helper
  const renderSocialLink = (url: string | null, icon: React.ReactNode, label: string) => {
    if (!url) return null;
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-foreground bg-muted px-2 py-1 rounded border border-border/60 transition-colors"
      >
        {icon}
        <span>{label}</span>
      </a>
    );
  };

  return (
    <div className="flex flex-col w-full min-h-0 bg-background font-sans">
      {isEditing ? (
        // EDIT MODE
        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0 scrollbar-none">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <h1 className="text-base font-extrabold tracking-tight">Edit Profile</h1>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(false)}
              className="h-8 w-8 p-0 hover:bg-muted cursor-pointer"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-4">
            <AvatarPicker currentAvatarUrl={avatarUrl} onSelectAvatar={setAvatarUrl} />

            <div className="space-y-3">
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">Full Name</span>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-muted-foreground uppercase">Degree</span>
                  <Input
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-muted-foreground uppercase">Graduation Year</span>
                  <Input
                    type="number"
                    value={gradYear}
                    onChange={(e) => setGradYear(Number(e.target.value))}
                    className="h-9 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-muted-foreground uppercase">Academic Year</span>
                  <select
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full h-9 rounded-md border border-border bg-background px-2 py-1 text-xs focus:outline-none focus:ring-1"
                  >
                    {ACADEMIC_YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-muted-foreground uppercase">Branch / Major Tag</span>
                  <select
                    value={branchTag}
                    onChange={(e) => setBranchTag(e.target.value)}
                    className="w-full h-9 rounded-md border border-border bg-background px-2 py-1 text-xs focus:outline-none focus:ring-1"
                  >
                    {BRANCHES_LIST.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-muted-foreground uppercase block mb-1">
                  Programming Languages (Select up to 3)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {LANGUAGES_LIST.map((lang) => {
                    const isSelected = selectedLanguages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => handleToggleLanguage(lang)}
                        className={`px-2 py-1 rounded text-[10px] font-semibold border transition-all ${
                          isSelected
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background text-muted-foreground border-border hover:bg-muted"
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">Bio</span>
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  className="text-xs rounded-md resize-none"
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-border/40">
                <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Social Links</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-bold text-muted-foreground uppercase">GitHub</span>
                    <Input
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/..."
                      className="h-9 text-xs"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-bold text-muted-foreground uppercase">LinkedIn</span>
                    <Input
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="https://linkedin.com/in/..."
                      className="h-9 text-xs"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-bold text-muted-foreground uppercase">Website</span>
                    <Input
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="https://..."
                      className="h-9 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2.5 pt-4 border-t border-border/60">
            <Button
              variant="outline"
              onClick={() => setIsEditing(false)}
              className="h-9 text-xs flex-1 cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="h-9 text-xs font-bold flex-1 cursor-pointer"
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              Save Changes
            </Button>
          </div>
        </div>
      ) : (
        // VIEW MODE
        <>
          {/* Profile Header */}
          <div className="p-4 border-b border-border/60 flex flex-col gap-3 shrink-0">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12 border border-border shadow-xs">
                  <AvatarImage src={currentUser.avatarUrl || ""} alt={currentUser.fullName} />
                  <AvatarFallback className="text-xs font-bold font-mono">
                    {currentUser.fullName.charAt(0)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col min-w-0">
                  <h1 className="text-sm font-bold text-foreground truncate">
                    {currentUser.fullName}
                  </h1>
                  <span className="text-[10px] text-muted-foreground">
                    u/{currentUser.profileSlug} • {currentUser.degree}, {currentUser.branch}
                  </span>
                  <span className="text-[9px] text-muted-foreground/80 leading-none mt-0.5">
                    ID: {currentUser.collegeId} • Year {currentUser.year} ({currentUser.graduationYear})
                  </span>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="h-8 px-2.5 text-xs font-bold shrink-0 cursor-pointer"
              >
                <Edit2 className="h-3.5 w-3.5 mr-1" />
                Edit Profile
              </Button>
            </div>

            {/* Bio */}
            {currentUser.bio && (
              <p className="text-xs text-foreground/90 leading-relaxed font-sans">
                {currentUser.bio}
              </p>
            )}

            {/* Identity Tags Display */}
            {currentUser.tags && (
              <div className="flex flex-wrap gap-1.5 mt-1 pt-1.5 border-t border-border/40">
                <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-primary/10 text-primary uppercase tracking-wider">
                  🎓 {currentUser.tags.academicYear}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-blue-500/10 text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  🏢 {currentUser.tags.branch}
                </span>
                {currentUser.tags.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-muted text-muted-foreground border border-border/60"
                  >
                    💻 {lang}
                  </span>
                ))}
              </div>
            )}

            {/* Social Badges */}
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {renderSocialLink(currentUser.githubUrl, <Github className="h-3 w-3" />, "GitHub")}
              {renderSocialLink(currentUser.linkedinUrl, <Linkedin className="h-3 w-3" />, "LinkedIn")}
              {renderSocialLink(currentUser.websiteUrl, <Globe className="h-3 w-3" />, "Website")}
              {renderSocialLink(currentUser.xUrl, <Twitter className="h-3 w-3" />, "X / Twitter")}
              {renderSocialLink(currentUser.instagramUrl, <Instagram className="h-3 w-3" />, "Instagram")}
              {renderSocialLink(
                currentUser.leetcodeUrl,
                <span className="text-[8px] font-extrabold font-mono shrink-0">LC</span>,
                "LeetCode"
              )}
            </div>
          </div>

          {/* Contribution Grid */}
          <div className="p-4 border-b border-border/60 grid grid-cols-4 gap-2 bg-muted/20 shrink-0">
            <div className="flex flex-col items-center justify-center p-2 bg-card rounded border border-border/60 text-center">
              <Award className="h-4 w-4 text-orange-500 fill-orange-500/10 mb-1" />
              <span className="text-xs font-bold leading-none">{currentUser.contributionScore}</span>
              <span className="text-[8px] text-muted-foreground mt-0.5 uppercase tracking-wider font-semibold">
                Score
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 bg-card rounded border border-border/60 text-center">
              <MessageSquare className="h-4 w-4 text-blue-500 fill-blue-500/10 mb-1" />
              <span className="text-xs font-bold leading-none">{currentUser.helpfulAnswersCount}</span>
              <span className="text-[8px] text-muted-foreground mt-0.5 uppercase tracking-wider font-semibold">
                Helpful
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 bg-card rounded border border-border/60 text-center">
              <Trophy className="h-4 w-4 text-yellow-500 fill-yellow-500/10 mb-1" />
              <span className="text-xs font-bold leading-none">{currentUser.challengesCompleted}</span>
              <span className="text-[8px] text-muted-foreground mt-0.5 uppercase tracking-wider font-semibold">
                Solves
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-2 bg-card rounded border border-border/60 text-center">
              <Calendar className="h-4 w-4 text-purple-500 fill-purple-500/10 mb-1" />
              <span className="text-xs font-bold leading-none">{currentUser.eventsOrganizedCount}</span>
              <span className="text-[8px] text-muted-foreground mt-0.5 uppercase tracking-wider font-semibold">
                Events
              </span>
            </div>
          </div>

          {/* User's Published Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 scrollbar-none">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
              Your Contributions ({userPosts.length})
            </span>

            {userPosts.length > 0 ? (
              userPosts.map((post) => <FeedCard key={post.id} post={post} />)
            ) : (
              <div className="text-center py-12 text-muted-foreground text-xs font-sans">
                You haven't posted any discussions yet.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
