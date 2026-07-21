"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useMock } from "@/lib/mockStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Check, ArrowRight, ArrowLeft, School, Mail, User, Share2, Compass, Shield } from "lucide-react";
import AvatarPicker from "@/features/profile/components/AvatarPicker";

const INTERESTS_LIST = [
  "Artificial Intelligence",
  "Software Engineering",
  "UI/UX Design",
  "Web Development",
  "Competitive Programming",
  "Basketball",
  "Football",
  "Music & Vocals",
  "Photography",
  "Product Management",
  "Finance & Trading",
  "Entrepreneurship",
];

const LANGUAGES_LIST = ["Python", "Java", "C++", "JavaScript", "Rust", "Go", "Kotlin"];
const BRANCHES_LIST = ["AI", "CSE", "IT", "ECE", "MBA", "MECH", "CIVIL", "MCA", "DESIGN"];
const ACADEMIC_YEARS = ["First Year", "Second Year", "Third Year", "Fourth Year", "Alumni"];

export default function OnboardingPage() {
  const router = useRouter();
  const { currentUser, updateCurrentUserProfile, communities, joinedSlugs, joinCommunity, leaveCommunity } = useMock();

  // Wizard Step
  const [step, setStep] = useState(1);

  // Form inputs
  const [collegeEmail, setCollegeEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [degree, setDegree] = useState("B.Tech");
  const [gradYear, setGradYear] = useState(2027);

  // Avatar & Identity Tags State
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl || "https://api.dicebear.com/7.x/adventurer/svg?seed=aditya");
  const [academicYear, setAcademicYear] = useState("Third Year");
  const [branchTag, setBranchTag] = useState("CSE");
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(["JavaScript"]);

  const [bio, setBio] = useState("");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [portfolio, setPortfolio] = useState("");

  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  // Email check
  const handleEmailNext = () => {
    if (!collegeEmail.includes("@") || !collegeEmail.endsWith(".edu")) {
      alert("Please enter a valid college email ending with .edu");
      return;
    }
    setStep(3);
  };

  const handleDetailsNext = () => {
    if (!fullName.trim() || !degree.trim()) {
      alert("Please fill in all required fields.");
      return;
    }
    setStep(4);
  };

  const handleTagsNext = () => {
    if (selectedLanguages.length > 3) {
      alert("You can select up to 3 programming languages.");
      return;
    }
    setStep(5);
  };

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

  const handleToggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const handleToggleJoin = (slug: string) => {
    if (joinedSlugs.includes(slug)) {
      leaveCommunity(slug);
    } else {
      joinCommunity(slug);
    }
  };

  const handleFinish = () => {
    // Map academic year to numeric year
    let numYear = 3;
    if (academicYear === "First Year") numYear = 1;
    else if (academicYear === "Second Year") numYear = 2;
    else if (academicYear === "Third Year") numYear = 3;
    else if (academicYear === "Fourth Year") numYear = 4;
    else if (academicYear === "Alumni") numYear = 5;

    // Save to mockStore currentUser
    updateCurrentUserProfile({
      fullName,
      email: collegeEmail,
      collegeEmail,
      branch: branchTag, // Store tag representation as branch
      degree,
      year: numYear,
      graduationYear: Number(gradYear),
      avatarUrl,
      bio: bio.trim() || null,
      githubUrl: github.trim() || null,
      linkedinUrl: linkedin.trim() || null,
      websiteUrl: portfolio.trim() || null,
      tags: {
        academicYear,
        branch: branchTag,
        languages: selectedLanguages,
      },
    });

    // Go to homepage
    router.push("/");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4 font-sans">
      <div className="w-full max-w-md bg-card text-card-foreground border border-border rounded-xl shadow-md p-6 flex flex-col gap-5">
        {/* Step Indicator */}
        <div className="flex items-center justify-between text-[10px] text-muted-foreground uppercase font-bold tracking-wider border-b border-border/40 pb-2">
          <span>Agora Onboarding</span>
          <span>Step {step} of 7</span>
        </div>

        {/* STEP 1: Welcome Screen */}
        {step === 1 && (
          <div className="flex flex-col gap-4 py-2">
            <div className="flex justify-center py-4 text-primary">
              <School className="h-14 w-14" />
            </div>
            <div className="text-center space-y-1">
              <h1 className="text-base font-extrabold tracking-tight">Welcome to Agora</h1>
              <p className="text-xs text-muted-foreground leading-relaxed px-4">
                Agora is the digital campus for your college. Discuss projects, join communities, view roadmaps, and compete in challenges.
              </p>
            </div>
            <Button onClick={() => setStep(2)} className="h-9 text-xs font-bold w-full mt-4 cursor-pointer">
              Get Started
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>
        )}

        {/* STEP 2: College Email Login */}
        {step === 2 && (
          <div className="flex flex-col gap-4">
            <div className="space-y-1">
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>Verify College Domain</span>
              </h2>
              <p className="text-xs text-muted-foreground leading-normal">
                Enter your official college-issued email (e.g. student@university.edu) to access your campus workspace.
              </p>
            </div>
            <div className="space-y-2 mt-2">
              <Input
                type="email"
                placeholder="you@college.edu"
                value={collegeEmail}
                onChange={(e) => setCollegeEmail(e.target.value)}
                className="h-9 text-xs"
                required
              />
              <span className="text-[9px] text-muted-foreground leading-none block">
                * An email verification simulation will trigger next.
              </span>
            </div>
            <div className="flex gap-2 mt-4 pt-2 border-t border-border/40">
              <Button variant="ghost" onClick={() => setStep(1)} className="h-9 text-xs flex-1 cursor-pointer">
                Back
              </Button>
              <Button onClick={handleEmailNext} className="h-9 text-xs font-bold flex-1 cursor-pointer">
                Verify
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Complete Profile Details */}
        {step === 3 && (
          <div className="flex flex-col gap-4">
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>Profile Credentials</span>
              </h2>
              <p className="text-xs text-muted-foreground">Required academic details.</p>
            </div>

            <div className="space-y-3 mt-1">
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">Full Name</span>
                <Input
                  placeholder="e.g. Aditya Kumar Singh"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-9 text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-muted-foreground uppercase">Degree</span>
                  <Input
                    placeholder="e.g. B.Tech"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    className="h-9 text-xs"
                    required
                  />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-bold text-muted-foreground uppercase">Graduation Year</span>
                  <Input
                    type="number"
                    value={gradYear}
                    onChange={(e) => setGradYear(Number(e.target.value))}
                    className="h-9 text-xs"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-2 border-t border-border/40">
              <Button variant="ghost" onClick={() => setStep(2)} className="h-9 text-xs flex-1 cursor-pointer">
                Back
              </Button>
              <Button onClick={handleDetailsNext} className="h-9 text-xs font-bold flex-1 cursor-pointer">
                Next
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 4: Choose Avatar & Identity Tags */}
        {step === 4 && (
          <div className="flex flex-col gap-4">
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-muted-foreground" />
                <span>Identity & Recognition</span>
              </h2>
              <p className="text-xs text-muted-foreground">Setup your profile avatar and identity tags.</p>
            </div>

            <div className="max-h-[360px] overflow-y-auto pr-1 space-y-4 py-1">
              <AvatarPicker currentAvatarUrl={avatarUrl} onSelectAvatar={setAvatarUrl} />

              <div className="border border-border/60 p-3 rounded-lg space-y-3 bg-muted/20">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">Academic Year</span>
                  <select
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                    className="w-full h-8 rounded-md border border-border bg-background px-2.5 py-1 text-xs focus:outline-none focus:ring-1"
                  >
                    {ACADEMIC_YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">Branch / Major Tag</span>
                  <select
                    value={branchTag}
                    onChange={(e) => setBranchTag(e.target.value)}
                    className="w-full h-8 rounded-md border border-border bg-background px-2.5 py-1 text-xs focus:outline-none focus:ring-1"
                  >
                    {BRANCHES_LIST.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase block">
                    Programming Languages (Select up to 3)
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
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
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-2 border-t border-border/40">
              <Button variant="ghost" onClick={() => setStep(3)} className="h-9 text-xs flex-1 cursor-pointer">
                Back
              </Button>
              <Button onClick={handleTagsNext} className="h-9 text-xs font-bold flex-1 cursor-pointer">
                Next
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 5: Optional Social & Bio */}
        {step === 5 && (
          <div className="flex flex-col gap-4">
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <Share2 className="h-4 w-4 text-muted-foreground" />
                <span>Professional Profiles</span>
              </h2>
              <p className="text-xs text-muted-foreground">Optional fields for portfolio links.</p>
            </div>

            <div className="space-y-3 mt-1">
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">Short Bio</span>
                <Textarea
                  placeholder="Introduce yourself to your campus..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  className="text-xs rounded-md resize-none"
                />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">GitHub Link</span>
                <Input
                  placeholder="https://github.com/username"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">LinkedIn Link</span>
                <Input
                  placeholder="https://linkedin.com/in/username"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">Portfolio Link</span>
                <Input
                  placeholder="https://portfolio.dev"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-2 border-t border-border/40">
              <Button variant="ghost" onClick={() => setStep(4)} className="h-9 text-xs flex-1 cursor-pointer">
                Back
              </Button>
              <Button onClick={() => setStep(6)} className="h-9 text-xs font-bold flex-1 cursor-pointer">
                Next
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 6: Choose Interests */}
        {step === 6 && (
          <div className="flex flex-col gap-4">
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-muted-foreground" />
                <span>Interests & Tech</span>
              </h2>
              <p className="text-xs text-muted-foreground">Select topics that you want to follow.</p>
            </div>

            <div className="flex flex-wrap gap-1.5 py-2 max-h-[220px] overflow-y-auto pr-1">
              {INTERESTS_LIST.map((interest) => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleToggleInterest(interest)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-primary/10 text-primary border-primary font-semibold"
                        : "bg-muted text-muted-foreground border-border hover:bg-muted/80 hover:text-foreground"
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 mt-4 pt-2 border-t border-border/40">
              <Button variant="ghost" onClick={() => setStep(5)} className="h-9 text-xs flex-1 cursor-pointer">
                Back
              </Button>
              <Button onClick={() => setStep(7)} className="h-9 text-xs font-bold flex-1 cursor-pointer">
                Next
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 7: Suggested Communities */}
        {step === 7 && (
          <div className="flex flex-col gap-4">
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold">Suggested Communities</h2>
              <p className="text-xs text-muted-foreground">Join clubs to complete setup.</p>
            </div>

            <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1">
              {communities.map((comm) => {
                const isJoined = joinedSlugs.includes(comm.slug);
                return (
                  <div
                    key={comm.id}
                    className="flex items-center justify-between p-2.5 rounded border border-border/80 bg-muted/20 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl shrink-0">{comm.icon}</span>
                      <div className="flex flex-col min-w-0">
                        <span className="font-bold truncate">{comm.name}</span>
                        <span className="text-[9px] text-muted-foreground">{comm.memberCount} members</span>
                      </div>
                    </div>
                    <Button
                      variant={isJoined ? "secondary" : "default"}
                      size="sm"
                      onClick={() => handleToggleJoin(comm.slug)}
                      className="h-7 text-[10px] font-bold cursor-pointer"
                    >
                      {isJoined ? "Joined" : "Join"}
                    </Button>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-2 mt-4 pt-2 border-t border-border/40">
              <Button variant="ghost" onClick={() => setStep(6)} className="h-9 text-xs flex-1 cursor-pointer">
                Back
              </Button>
              <Button onClick={handleFinish} className="h-9 text-xs font-bold flex-1 cursor-pointer">
                Enter Agora
                <Check className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
