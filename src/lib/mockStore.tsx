"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Profile,
  Community,
  Post,
  Comment,
  Event,
  Challenge,
  Resource,
  Notification,
  demoUser,
  mockPosts as initialPosts,
  mockCommunities as initialCommunities,
  mockEvents as initialEvents,
  mockChallenges as initialChallenges,
  mockResources as initialResources,
  mockNotifications as initialNotifications,
  mockComments as initialComments,
} from "./mockData";
import { supabase } from "./supabaseClient";

interface MockContextType {
  currentUser: Profile;
  updateCurrentUserProfile: (fields: Partial<Profile>) => Promise<void>;
  communities: Community[];
  joinedSlugs: string[];
  joinCommunity: (slug: string) => Promise<void>;
  leaveCommunity: (slug: string) => Promise<void>;
  posts: Post[];
  createPost: (postData: {
    title: string;
    content: string;
    type: Post["type"];
    communitySlugs: string[];
    imageUrl?: string | null;
  }) => Promise<Post>;
  votePost: (postId: string, val: 1 | -1) => Promise<void>;
  toggleBookmarkPost: (postId: string) => void;
  getPostComments: (postId: string) => Comment[];
  addComment: (postId: string, parentId: string | null, content: string) => Promise<Comment>;
  voteComment: (commentId: string, val: 1 | -1) => void;
  events: Event[];
  registerEvent: (eventId: string) => Promise<void>;
  unregisterEvent: (eventId: string) => Promise<void>;
  challenges: Challenge[];
  submitChallenge: (challengeId: string, submission: string) => Promise<void>;
  resources: Resource[];
  addResource: (communityId: string, resourceData: Omit<Resource, "id" | "communityId" | "createdAt">) => Resource;
  notifications: Notification[];
  markNotificationAsRead: (notificationId: string) => void;
  updateIdentityTags: (tags: { academicYear: string; branch: string; languages: string[] }) => void;
  // Admin Dashboard Hooks
  addCommunity: (commData: { name: string; slug: string; icon: string; category: string; description: string }) => Promise<void>;
  addEvent: (evtData: { title: string; description: string; startDate: string; capacity?: number; communitySlug: string }) => Promise<void>;
  addChallenge: (chData: { title: string; description: string; points: number; difficulty: "EASY" | "MEDIUM" | "HARD"; deadline: string }) => Promise<void>;
  createAnnouncement: (annData: { title: string; content: string }) => Promise<void>;
}

const MockContext = createContext<MockContextType | undefined>(undefined);

// Helper to map DB profile columns to client Profile interface
function mapDbProfileToClient(profile: any): Profile {
  return {
    id: profile.id,
    email: profile.email,
    fullName: profile.full_name,
    profileSlug: profile.username,
    avatarUrl: profile.avatar_url,
    role: profile.email === "jr.aditya004@gmail.com" ? "ADMIN" : "USER",
    collegeId: demoUser.collegeId,
    collegeEmail: profile.email,
    branch: profile.branch || "",
    year: profile.year || 1,
    degree: demoUser.degree,
    graduationYear: demoUser.graduationYear,
    bio: profile.bio || null,
    websiteUrl: demoUser.websiteUrl,
    githubUrl: demoUser.githubUrl,
    linkedinUrl: demoUser.linkedinUrl,
    xUrl: demoUser.xUrl,
    instagramUrl: demoUser.instagramUrl,
    leetcodeUrl: demoUser.leetcodeUrl,
    codeforcesUrl: demoUser.codeforcesUrl,
    codechefUrl: demoUser.codechefUrl,
    kaggleUrl: demoUser.kaggleUrl,
    behanceUrl: demoUser.behanceUrl,
    dribbbleUrl: demoUser.dribbbleUrl,
    contributionScore: profile.contribution_score || 0,
    helpfulAnswersCount: demoUser.helpfulAnswersCount,
    challengesCompleted: profile.challenges_completed || 0,
    eventsOrganizedCount: demoUser.eventsOrganizedCount,
    createdAt: profile.created_at || new Date().toISOString(),
    tags: {
      academicYear: (profile.year || 1).toString(),
      branch: profile.branch || "",
      languages: profile.languages || [],
    }
  };
}

// Helper to build recursive comment-replies tree from flat DB structure
function buildCommentTree(flatComments: Comment[]): Comment[] {
  const commentMap = new Map<string, Comment>();
  const roots: Comment[] = [];

  flatComments.forEach((c) => {
    commentMap.set(c.id, { ...c, replies: [] });
  });

  flatComments.forEach((c) => {
    const mapped = commentMap.get(c.id)!;
    if (c.parentId) {
      const parent = commentMap.get(c.parentId);
      if (parent) {
        parent.replies = parent.replies || [];
        parent.replies.push(mapped);
      } else {
        roots.push(mapped);
      }
    } else {
      roots.push(mapped);
    }
  });

  return roots;
}

export function MockProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Profile>(demoUser);
  const [communities, setCommunities] = useState<Community[]>(initialCommunities);
  const [joinedSlugs, setJoinedSlugs] = useState<string[]>(["ai-club", "placements"]);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [commentsList, setCommentsList] = useState<Comment[]>(initialComments);
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);
  const [resources, setResources] = useState<Resource[]>(initialResources);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  // Load from Supabase or Self-Seed on first-time mount
  useEffect(() => {
    async function initSupabase() {
      // 1. Ensure profile exists in profiles table
      let { data: profile, error: profileErr } = await supabase
        .from("profiles")
        .select("*")
        .eq("email", currentUser.email)
        .maybeSingle();

      const profileUuid = "00000000-0000-0000-0000-000000000000";

      if (profileErr || !profile) {
        const { data: newProfile } = await supabase
          .from("profiles")
          .insert({
            id: profileUuid,
            email: currentUser.email,
            full_name: currentUser.fullName,
            username: currentUser.profileSlug,
            avatar_url: currentUser.avatarUrl,
            year: currentUser.year || 1,
            branch: currentUser.branch || "",
            languages: currentUser.tags?.languages || [],
            contribution_score: currentUser.contributionScore,
            bio: currentUser.bio || "",
          })
          .select("*")
          .single();
        if (newProfile) profile = newProfile;
      }

      if (profile) {
        setCurrentUser(mapDbProfileToClient(profile));
      }

      // 2. Fetch or seed communities
      let { data: dbComms } = await supabase.from("communities").select("*");
      if (!dbComms || dbComms.length === 0) {
        const seedComms = initialCommunities.map(c => ({
          id: c.id,
          slug: c.slug,
          name: c.name,
          description: c.description,
          category: c.category,
          banner: c.banner,
          icon: c.icon,
          is_official: c.isOfficial,
          member_count: c.memberCount
        }));
        await supabase.from("communities").insert(seedComms);
        dbComms = await supabase.from("communities").select("*").then(r => r.data || []);
      }

      const formattedComms: Community[] = (dbComms || []).map(c => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        description: c.description || "",
        category: c.category,
        banner: c.banner || "linear-gradient(135deg, #1e293b, #0f172a)",
        icon: c.icon || "🏫",
        isOfficial: c.is_official,
        memberCount: c.member_count || 0,
        visibility: "PUBLIC",
        color: "#0f172a",
        createdAt: c.created_at || new Date().toISOString()
      }));
      setCommunities(formattedComms);

      // 3. Fetch joined community slugs
      const activeProfileId = profile?.id || profileUuid;
      const { data: dbMembers } = await supabase
        .from("community_members")
        .select("community_id")
        .eq("profile_id", activeProfileId);
      
      if (dbMembers && dbMembers.length > 0) {
        const joined = formattedComms
          .filter(c => dbMembers.some(m => m.community_id === c.id))
          .map(c => c.slug);
        setJoinedSlugs(joined);
      } else {
        const defaultJoins = formattedComms.filter(c => ["ai-club", "placements"].includes(c.slug));
        const joinsToInsert = defaultJoins.map(c => ({
          profile_id: activeProfileId,
          community_id: c.id
        }));
        await supabase.from("community_members").insert(joinsToInsert);
        setJoinedSlugs(["ai-club", "placements"]);
      }

      // 4. Fetch or seed challenges
      let { data: dbChalls } = await supabase.from("challenges").select("*");
      if (!dbChalls || dbChalls.length === 0) {
        const seedChalls = initialChallenges.map(ch => ({
          id: ch.id,
          community_id: ch.communityId,
          title: ch.title,
          description: ch.description,
          difficulty: ch.difficulty,
          submission_type: ch.submissionType,
          attachments: ch.attachments || [],
          points: ch.points,
          status: ch.status
        }));
        await supabase.from("challenges").insert(seedChalls);
        dbChalls = await supabase.from("challenges").select("*").then(r => r.data || []);
      }
      const formattedChalls: Challenge[] = (dbChalls || []).map(ch => {
        const matchingComm = formattedComms.find(c => c.id === ch.community_id);
        return {
          id: ch.id,
          communityId: ch.community_id,
          community: matchingComm,
          title: ch.title,
          description: ch.description,
          difficulty: ch.difficulty as any,
          submissionType: ch.submission_type as any,
          attachments: ch.attachments,
          winnerCount: 3,
          status: ch.status as any,
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 86400000 * 10).toISOString(),
          points: ch.points,
          memberSubmitted: false,
          submissionCount: 5,
          createdAt: ch.created_at
        };
      });
      setChallenges(formattedChalls);

      // 5. Fetch or seed events
      let { data: dbEvts } = await supabase.from("events").select("*");
      if (!dbEvts || dbEvts.length === 0) {
        const seedEvts = initialEvents.map(e => ({
          id: e.id,
          community_id: e.communityId,
          title: e.title,
          description: e.description,
          location: e.location,
          start_date: e.startDate,
          end_date: e.endDate,
          points: 30,
          status: e.status
        }));
        await supabase.from("events").insert(seedEvts);
        dbEvts = await supabase.from("events").select("*").then(r => r.data || []);
      }
      const formattedEvts: Event[] = (dbEvts || []).map(e => {
        const matchingComm = formattedComms.find(c => c.id === e.community_id);
        const eventOrganizer = profile ? mapDbProfileToClient(profile) : demoUser;

        return {
          id: e.id,
          communityId: e.community_id,
          community: matchingComm,
          organizerId: activeProfileId,
          organizer: eventOrganizer,
          title: e.title,
          description: e.description || "",
          coverImage: null,
          locationType: "PHYSICAL",
          location: e.location || "Campus block",
          meetingLink: null,
          startDate: e.start_date,
          endDate: e.end_date,
          registrationDeadline: null,
          capacity: 100,
          status: e.status as any,
          memberRegistered: false,
          registeredCount: 12,
          createdAt: e.created_at || new Date().toISOString()
        };
      });
      setEvents(formattedEvts);

      // 6. Fetch or seed posts
      let { data: dbPosts } = await supabase.from("posts").select("*");
      if (!dbPosts || dbPosts.length === 0) {
        const seedPosts = initialPosts.map(p => ({
          id: p.id,
          author_id: activeProfileId,
          title: p.title,
          content: p.content,
          type: p.type,
          upvotes: p.voteCount,
          downvotes: 0,
          is_campus_announcement: p.isCampusAnnouncement,
          created_at: p.createdAt
        }));
        await supabase.from("posts").insert(seedPosts);
        
        const seedJoins = initialPosts.map(p => {
          const mainComm = p.communities[0];
          const matchedDbComm = formattedComms.find(c => c.slug === mainComm?.slug);
          return {
            post_id: p.id,
            community_id: matchedDbComm?.id || "c-1"
          };
        });
        await supabase.from("post_communities").insert(seedJoins);

        dbPosts = await supabase.from("posts").select("*").then(r => r.data || []);
      }

      const { data: postComms } = await supabase.from("post_communities").select("*");

      const formattedPosts: Post[] = (dbPosts || []).map(p => {
        const matchingCommIds = (postComms || [])
          .filter(pc => pc.post_id === p.id)
          .map(pc => pc.community_id);
        const postCommunitiesList = formattedComms.filter(c => matchingCommIds.includes(c.id));
        
        const mappedAuthor = (profile && p.author_id === profile.id)
          ? mapDbProfileToClient(profile)
          : demoUser;

        return {
          id: p.id,
          authorId: p.author_id,
          author: mappedAuthor,
          type: p.type as any,
          title: p.title,
          content: p.content,
          imageUrl: null,
          voteCount: p.upvotes - p.downvotes,
          commentCount: 0,
          isCampusAnnouncement: p.is_campus_announcement,
          createdAt: p.created_at,
          communities: postCommunitiesList,
          myVote: null,
          isBookmarked: false
        };
      });
      setPosts(formattedPosts);

      // 7. Fetch or seed comments
      let { data: dbComments } = await supabase.from("comments").select("*");
      if (!dbComments || dbComments.length === 0) {
        const seedComments = initialComments.map(c => ({
          id: c.id,
          post_id: c.postId,
          author_id: activeProfileId,
          content: c.content,
          parent_id: c.parentId,
          created_at: c.createdAt
        }));
        await supabase.from("comments").insert(seedComments);
        dbComments = await supabase.from("comments").select("*").then(r => r.data || []);
      }
      const formattedComments: Comment[] = (dbComments || []).map(c => {
        const mappedAuthor = (profile && c.author_id === profile.id)
          ? mapDbProfileToClient(profile)
          : demoUser;

        return {
          id: c.id,
          postId: c.post_id,
          authorId: c.author_id,
          author: mappedAuthor,
          content: c.content,
          parentId: c.parent_id,
          voteCount: 0,
          myVote: null as any,
          createdAt: c.created_at,
          replies: []
        };
      });
      setCommentsList(formattedComments);
    }

    initSupabase().catch(err => {
      console.error("Error synchronizing with Supabase:", err);
    });
  }, []);

  const updateCurrentUserProfile = async (fields: Partial<Profile>) => {
    // 1. Local state update
    setCurrentUser((prev) => ({ ...prev, ...fields }));

    // 2. Persist in Supabase
    const dbFields: any = {};
    if (fields.fullName !== undefined) dbFields.full_name = fields.fullName;
    if (fields.profileSlug !== undefined) dbFields.username = fields.profileSlug;
    if (fields.avatarUrl !== undefined) dbFields.avatar_url = fields.avatarUrl;
    if (fields.year !== undefined) dbFields.year = fields.year;
    if (fields.branch !== undefined) dbFields.branch = fields.branch;
    if (fields.tags?.languages !== undefined) dbFields.languages = fields.tags.languages;
    if (fields.bio !== undefined) dbFields.bio = fields.bio;
    if (fields.contributionScore !== undefined) dbFields.contribution_score = fields.contributionScore;

    if (Object.keys(dbFields).length > 0) {
      await supabase
        .from("profiles")
        .update(dbFields)
        .eq("id", currentUser.id);
    }
  };

  const joinCommunity = async (slug: string) => {
    // Local updates
    setJoinedSlugs((prev) => [...prev, slug]);
    setCommunities((prev) =>
      prev.map((c) =>
        c.slug === slug ? { ...c, memberCount: c.memberCount + 1 } : c
      )
    );

    const targetComm = communities.find(c => c.slug === slug);
    if (targetComm) {
      await supabase
        .from("community_members")
        .insert({
          profile_id: currentUser.id,
          community_id: targetComm.id
        });
      
      // Auto-trigger handles points, update client score optimistically (+5)
      setCurrentUser((prev) => ({
        ...prev,
        contributionScore: prev.contributionScore + 5
      }));
    }
  };

  const leaveCommunity = async (slug: string) => {
    // Local updates
    setJoinedSlugs((prev) => prev.filter((s) => s !== slug));
    setCommunities((prev) =>
      prev.map((c) =>
        c.slug === slug ? { ...c, memberCount: Math.max(0, c.memberCount - 1) } : c
      )
    );

    const targetComm = communities.find(c => c.slug === slug);
    if (targetComm) {
      await supabase
        .from("community_members")
        .delete()
        .eq("profile_id", currentUser.id)
        .eq("community_id", targetComm.id);

      // Auto-trigger handles points, update client score optimistically (-5)
      setCurrentUser((prev) => ({
        ...prev,
        contributionScore: Math.max(0, prev.contributionScore - 5)
      }));
    }
  };

  const createPost = async (postData: {
    title: string;
    content: string;
    type: Post["type"];
    communitySlugs: string[];
    imageUrl?: string | null;
  }) => {
    const selectedComms = communities.filter((c) =>
      postData.communitySlugs.includes(c.slug)
    );

    const postId = `p-${Date.now()}`;
    const newPost: Post = {
      id: postId,
      authorId: currentUser.id,
      author: currentUser,
      type: postData.type,
      title: postData.title,
      content: postData.content,
      imageUrl: postData.imageUrl || null,
      voteCount: 1,
      commentCount: 0,
      isCampusAnnouncement: currentUser.role === "ADMIN",
      createdAt: new Date().toISOString(),
      communities: selectedComms,
      myVote: 1,
      isBookmarked: false,
    };

    setPosts((prev) => [newPost, ...prev]);

    await supabase.from("posts").insert({
      id: postId,
      author_id: currentUser.id,
      title: postData.title,
      content: postData.content,
      type: postData.type,
      upvotes: 1,
      is_campus_announcement: currentUser.role === "ADMIN"
    });

    const postCommInserts = selectedComms.map(c => ({
      post_id: postId,
      community_id: c.id
    }));
    await supabase.from("post_communities").insert(postCommInserts);

    let pointsToAdd = 10;
    if (postData.type === "RESOURCE") pointsToAdd = 20;
    else if (postData.type === "QUESTION") pointsToAdd = 12;
    else if (postData.type === "POLL") pointsToAdd = 8;

    setCurrentUser((prev) => ({
      ...prev,
      contributionScore: prev.contributionScore + pointsToAdd
    }));

    return newPost;
  };

  const votePost = async (postId: string, val: 1 | -1) => {
    let diff = 0;
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        let newMyVote: Post["myVote"] = val;
        if (p.myVote === val) {
          diff = -val;
          newMyVote = null;
        } else if (p.myVote && p.myVote !== val) {
          diff = val * 2;
        } else {
          diff = val;
        }
        return {
          ...p,
          voteCount: p.voteCount + diff,
          myVote: newMyVote,
        };
      })
    );

    const post = posts.find((p) => p.id === postId);
    if (post) {
      const newVoteCount = post.voteCount + diff;
      await supabase
        .from("posts")
        .update({ upvotes: Math.max(0, newVoteCount) })
        .eq("id", postId);
    }
  };

  const toggleBookmarkPost = (postId: string) => {
    setPosts((prev) => {
      const updated = prev.map((p) =>
        p.id === postId ? { ...p, isBookmarked: !p.isBookmarked } : p
      );
      return updated;
    });
  };

  const getPostComments = (postId: string) => {
    return buildCommentTree(commentsList.filter((c) => c.postId === postId));
  };

  const addComment = async (postId: string, parentId: string | null, content: string) => {
    const commentId = `cm-${Date.now()}`;
    const newComment: Comment = {
      id: commentId,
      postId,
      authorId: currentUser.id,
      author: currentUser,
      parentId,
      content,
      voteCount: 0,
      myVote: null,
      createdAt: new Date().toISOString(),
      replies: []
    };

    setCommentsList((prev) => [...prev, newComment]);

    await supabase.from("comments").insert({
      id: commentId,
      post_id: postId,
      author_id: currentUser.id,
      content,
      parent_id: parentId
    });

    const pointsToAdd = parentId ? 2 : 3;
    setCurrentUser((prev) => ({
      ...prev,
      contributionScore: prev.contributionScore + pointsToAdd
    }));

    return newComment;
  };

  const voteComment = (commentId: string, val: 1 | -1) => {
    setCommentsList((prev) => {
      return prev.map((c) => {
        if (c.id !== commentId) return c;
        let diff = 0;
        let newMyVote: Comment["myVote"] = val;
        if (c.myVote === val) {
          diff = -val;
          newMyVote = null;
        } else if (c.myVote && c.myVote !== val) {
          diff = val * 2;
        } else {
          diff = val;
        }
        return { ...c, voteCount: c.voteCount + diff, myVote: newMyVote };
      });
    });
  };

  const registerEvent = async (eventId: string) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, memberRegistered: true, registeredCount: e.registeredCount + 1 }
          : e
      )
    );

    await supabase.from("event_rsvps").insert({
      event_id: eventId,
      profile_id: currentUser.id
    });

    setCurrentUser((prev) => ({
      ...prev,
      contributionScore: prev.contributionScore + 30
    }));
  };

  const unregisterEvent = async (eventId: string) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, memberRegistered: false, registeredCount: Math.max(0, e.registeredCount - 1) }
          : e
      )
    );

    await supabase
      .from("event_rsvps")
      .delete()
      .eq("event_id", eventId)
      .eq("profile_id", currentUser.id);

    setCurrentUser((prev) => ({
      ...prev,
      contributionScore: Math.max(0, prev.contributionScore - 30)
    }));
  };

  const submitChallenge = async (challengeId: string, submission: string) => {
    setChallenges((prev) =>
      prev.map((ch) =>
        ch.id === challengeId
          ? { ...ch, memberSubmitted: true, submissionCount: ch.submissionCount + 1 }
          : ch
      )
    );

    await supabase.from("challenge_submissions").insert({
      challenge_id: challengeId,
      profile_id: currentUser.id,
      submission_content: submission
    });

    const challenge = challenges.find((ch) => ch.id === challengeId);
    const rewardPoints = (challenge?.points || 100) + 100;

    setCurrentUser((prev) => ({
      ...prev,
      contributionScore: prev.contributionScore + rewardPoints,
      challengesCompleted: prev.challengesCompleted + 1
    }));
  };

  const addResource = (
    communityId: string,
    resourceData: Omit<Resource, "id" | "communityId" | "createdAt">
  ) => {
    const newResource: Resource = {
      id: `r-${Date.now()}`,
      communityId,
      title: resourceData.title,
      description: resourceData.description,
      url: resourceData.url,
      category: resourceData.category,
      createdAt: new Date().toISOString(),
    };

    setResources((prev) => [newResource, ...prev]);

    setCurrentUser((prev) => ({
      ...prev,
      contributionScore: prev.contributionScore + 15
    }));

    return newResource;
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notificationId ? { ...n, isRead: true } : n
      )
    );
  };

  const addCommunity = async (commData: { name: string; slug: string; icon: string; category: string; description: string }) => {
    const id = `c-${Date.now()}`;
    const newComm: Community = {
      id,
      name: commData.name,
      slug: commData.slug.toLowerCase().trim(),
      icon: commData.icon,
      category: commData.category,
      description: commData.description,
      memberCount: 1,
      banner: "linear-gradient(135deg, #1e293b, #0f172a)",
      isOfficial: false,
      visibility: "PUBLIC",
      color: "#0f172a",
      createdAt: new Date().toISOString(),
    };
    
    setCommunities((prev) => [...prev, newComm]);

    await supabase.from("communities").insert({
      id,
      slug: commData.slug.toLowerCase().trim(),
      name: commData.name,
      description: commData.description,
      category: commData.category,
      icon: commData.icon,
      is_official: false,
      member_count: 1
    });
  };

  const addEvent = async (evtData: { title: string; description: string; startDate: string; capacity?: number; communitySlug: string }) => {
    const community = communities.find(c => c.slug === evtData.communitySlug);
    const id = `e-${Date.now()}`;
    const newEvt: Event = {
      id,
      communityId: community?.id || "",
      organizerId: currentUser.id,
      organizer: currentUser,
      title: evtData.title,
      description: evtData.description,
      coverImage: null,
      locationType: "PHYSICAL",
      location: "Campus block",
      meetingLink: null,
      startDate: evtData.startDate,
      endDate: new Date(new Date(evtData.startDate).getTime() + 2 * 60 * 60 * 1000).toISOString(),
      registrationDeadline: null,
      capacity: evtData.capacity || null,
      status: "UPCOMING",
      memberRegistered: false,
      registeredCount: 0,
      createdAt: new Date().toISOString(),
      community: community,
    };
    setEvents((prev) => [newEvt, ...prev]);

    await supabase.from("events").insert({
      id,
      community_id: community?.id || "c-1",
      title: evtData.title,
      description: evtData.description,
      location: "Campus block",
      start_date: evtData.startDate,
      end_date: new Date(new Date(evtData.startDate).getTime() + 2 * 60 * 60 * 1000).toISOString(),
      points: 30,
      status: "UPCOMING"
    });
  };

  const addChallenge = async (chData: { title: string; description: string; points: number; difficulty: "EASY" | "MEDIUM" | "HARD"; deadline: string }) => {
    const id = `ch-${Date.now()}`;
    const newCh: Challenge = {
      id,
      communityId: "c-3",
      title: chData.title,
      description: chData.description,
      difficulty: chData.difficulty,
      submissionType: "LINK",
      attachments: [],
      winnerCount: 3,
      status: "ACTIVE",
      startDate: new Date().toISOString(),
      endDate: chData.deadline,
      points: chData.points,
      memberSubmitted: false,
      submissionCount: 0,
      createdAt: new Date().toISOString(),
    };
    setChallenges((prev) => [newCh, ...prev]);

    await supabase.from("challenges").insert({
      id,
      community_id: "c-3",
      title: chData.title,
      description: chData.description,
      difficulty: chData.difficulty,
      submission_type: "LINK",
      points: chData.points,
      status: "ACTIVE"
    });
  };

  const createAnnouncement = async (annData: { title: string; content: string }) => {
    const id = `ann-${Date.now()}`;
    const newPost: Post = {
      id,
      authorId: currentUser.id,
      author: currentUser,
      type: "DISCUSSION",
      title: annData.title,
      content: annData.content,
      imageUrl: null,
      voteCount: 0,
      commentCount: 0,
      isCampusAnnouncement: true,
      createdAt: new Date().toISOString(),
      communities: [],
      myVote: null,
      isBookmarked: false,
    };
    setPosts((prev) => [newPost, ...prev]);

    await supabase.from("posts").insert({
      id,
      author_id: currentUser.id,
      title: annData.title,
      content: annData.content,
      type: "DISCUSSION",
      is_campus_announcement: true
    });
  };

  const updateIdentityTags = (tags: { academicYear: string; branch: string; languages: string[] }) => {
    updateCurrentUserProfile({
      year: parseInt(tags.academicYear) || 1,
      branch: tags.branch,
      tags: {
        academicYear: tags.academicYear,
        branch: tags.branch,
        languages: tags.languages
      }
    });
  };

  return (
    <MockContext.Provider
      value={{
        currentUser,
        updateCurrentUserProfile,
        communities,
        joinedSlugs,
        joinCommunity,
        leaveCommunity,
        posts,
        createPost,
        votePost,
        toggleBookmarkPost,
        getPostComments,
        addComment,
        voteComment,
        events,
        registerEvent,
        unregisterEvent,
        challenges,
        submitChallenge,
        resources,
        addResource,
        notifications,
        markNotificationAsRead,
        updateIdentityTags,
        addCommunity,
        addEvent,
        addChallenge,
        createAnnouncement,
      }}
    >
      {children}
    </MockContext.Provider>
  );
}

export function useMock() {
  const context = useContext(MockContext);
  if (context === undefined) {
    throw new Error("useMock must be used within a MockProvider");
  }
  return context;
}
