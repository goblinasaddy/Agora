export interface Profile {
  id: string;
  email: string;
  fullName: string;
  profileSlug: string;
  avatarUrl: string | null;
  role: "USER" | "ADMIN";
  
  // College Specifics
  collegeId: string | null;
  collegeEmail: string;
  branch: string;
  year: number;
  degree: string;
  graduationYear: number;
  
  // Social Links
  bio: string | null;
  websiteUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  xUrl: string | null;
  instagramUrl: string | null;
  leetcodeUrl: string | null;
  codeforcesUrl: string | null;
  codechefUrl: string | null;
  kaggleUrl: string | null;
  behanceUrl: string | null;
  dribbbleUrl: string | null;
  
  // Contribution Metrics
  contributionScore: number;
  helpfulAnswersCount: number;
  challengesCompleted: number;
  eventsOrganizedCount: number;
  createdAt: string;
  tags?: {
    academicYear: string;
    branch: string;
    languages: string[];
  };
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string | null; // Emoji or icon code
  banner: string | null; // CSS gradient or color class
  category: string;
  memberCount: number;
  isOfficial: boolean;
  visibility: "PUBLIC" | "RESTRICTED";
  color: string; // Accent color hex
  createdAt: string;
}

export type PostType = "DISCUSSION" | "QUESTION" | "POLL" | "RESOURCE";

export interface PollOption {
  id: string;
  option: string;
  voteCount: number;
}

export interface Post {
  id: string;
  authorId: string;
  author: Profile;
  type: PostType;
  title: string;
  content: string;
  imageUrl?: string | null;
  voteCount: number;
  commentCount: number;
  isCampusAnnouncement: boolean;
  createdAt: string;
  communities: Community[];
  pollOptions?: PollOption[];
  myVote?: 1 | -1 | null; // Track current user's local vote
  isBookmarked?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  author: Profile;
  parentId: string | null;
  content: string;
  voteCount: number;
  createdAt: string;
  replies?: Comment[];
  myVote?: 1 | -1 | null; // Track current user's local vote
}

export interface Event {
  id: string;
  communityId: string;
  community?: Community;
  organizerId: string;
  organizer: Profile;
  title: string;
  description: string;
  coverImage: string | null;
  locationType: "PHYSICAL" | "ONLINE";
  location: string;
  meetingLink: string | null;
  startDate: string;
  endDate: string;
  registrationDeadline: string | null;
  capacity: number | null;
  status: "UPCOMING" | "ONGOING" | "COMPLETED" | "CANCELLED";
  memberRegistered: boolean;
  registeredCount: number;
  createdAt: string;
}

export interface Challenge {
  id: string;
  communityId: string;
  community?: Community;
  title: string;
  description: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  submissionType: "LINK" | "PDF" | "TEXT" | "CODE";
  attachments: string[];
  winnerCount: number;
  status: "UPCOMING" | "ACTIVE" | "ENDED";
  startDate: string;
  endDate: string;
  points: number;
  memberSubmitted: boolean;
  submissionCount: number;
  createdAt: string;
}

export interface Resource {
  id: string;
  communityId: string;
  community?: Community;
  title: string;
  description: string | null;
  url: string;
  category: "Link" | "PDF" | "Roadmap" | "Github" | "Drive";
  createdAt: string;
}

export interface Notification {
  id: string;
  profileId: string;
  title: string;
  content: string;
  isRead: boolean;
  link: string | null;
  createdAt: string;
}

// ==========================================
// MOCK DATA GENERATION
// ==========================================

export const demoUser: Profile = {
  id: "u-current",
  email: "jr.aditya004@gmail.com",
  fullName: "Aditya Kumar Singh",
  profileSlug: "aditya-singh",
  avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=aditya",
  role: "USER",
  collegeId: "CS2023089",
  collegeEmail: "jr.aditya004@gmail.com",
  branch: "Computer Science & Engineering",
  year: 3,
  degree: "B.Tech",
  graduationYear: 2027,
  bio: "Founding Engineer @ Agora. Passionate about Next.js, Rust, and compiler design. Building the college digital campus.",
  websiteUrl: "https://aditya.dev",
  githubUrl: "https://github.com/goblinasaddy",
  linkedinUrl: "https://linkedin.com/in/aditya-singh",
  xUrl: "https://x.com/aditya_singh",
  instagramUrl: "https://instagram.com/aditya",
  leetcodeUrl: "https://leetcode.com/aditya",
  codeforcesUrl: null,
  codechefUrl: null,
  kaggleUrl: null,
  behanceUrl: null,
  dribbbleUrl: null,
  contributionScore: 420,
  helpfulAnswersCount: 24,
  challengesCompleted: 8,
  eventsOrganizedCount: 2,
  createdAt: "2025-09-01T00:00:00Z",
  tags: {
    academicYear: "Third Year",
    branch: "CSE",
    languages: ["JavaScript", "Rust", "Go"],
  },
};

export const mockProfiles: Profile[] = [
  demoUser,
  {
    id: "u-2",
    email: "priya.sharma@college.edu",
    fullName: "Priya Sharma",
    profileSlug: "priya-sharma",
    avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=priya",
    role: "ADMIN",
    collegeId: "AI2023012",
    collegeEmail: "priya.sharma@college.edu",
    branch: "Artificial Intelligence & ML",
    year: 3,
    degree: "B.Tech",
    graduationYear: 2027,
    bio: "AI Club President. Love research in diffusion models. Reach out for collaborations!",
    websiteUrl: null,
    githubUrl: "https://github.com/priya-ai",
    linkedinUrl: "https://linkedin.com/in/priya-sharma",
    xUrl: null,
    instagramUrl: null,
    leetcodeUrl: null,
    codeforcesUrl: null,
    codechefUrl: null,
    kaggleUrl: "https://kaggle.com/priyasharma",
    behanceUrl: null,
    dribbbleUrl: null,
    contributionScore: 890,
    helpfulAnswersCount: 52,
    challengesCompleted: 14,
    eventsOrganizedCount: 9,
    createdAt: "2025-08-15T00:00:00Z",
    tags: {
      academicYear: "Third Year",
      branch: "AI",
      languages: ["Python", "Rust", "C++"],
    },
  },
  {
    id: "u-3",
    email: "rohan.das@college.edu",
    fullName: "Rohan Das",
    profileSlug: "rohan-das",
    avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=rohan",
    role: "USER",
    collegeId: "EE2024045",
    collegeEmail: "rohan.das@college.edu",
    branch: "Electrical Engineering",
    year: 2,
    degree: "B.Tech",
    graduationYear: 2028,
    bio: "Music enthusiast. Playing drums for 5 years. Always down to jam! 🥁",
    websiteUrl: null,
    githubUrl: null,
    linkedinUrl: null,
    xUrl: null,
    instagramUrl: "https://instagram.com/rohan_jams",
    leetcodeUrl: null,
    codeforcesUrl: null,
    codechefUrl: null,
    kaggleUrl: null,
    behanceUrl: null,
    dribbbleUrl: null,
    contributionScore: 120,
    helpfulAnswersCount: 3,
    challengesCompleted: 2,
    eventsOrganizedCount: 1,
    createdAt: "2025-10-10T00:00:00Z",
    tags: {
      academicYear: "Second Year",
      branch: "ECE",
      languages: ["C++", "Java"],
    },
  },
  {
    id: "u-4",
    email: "kabir.singh@college.edu",
    fullName: "Kabir Singh",
    profileSlug: "kabir-singh",
    avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=kabir",
    role: "USER",
    collegeId: "ME2023055",
    collegeEmail: "kabir.singh@college.edu",
    branch: "Mechanical Engineering",
    year: 3,
    degree: "B.Tech",
    graduationYear: 2027,
    bio: "Design Head at SAE Club. Aerodynamics, SolidWorks, and Sketching.",
    websiteUrl: null,
    githubUrl: null,
    linkedinUrl: "https://linkedin.com/in/kabir-mech",
    xUrl: null,
    instagramUrl: null,
    leetcodeUrl: null,
    codeforcesUrl: null,
    codechefUrl: null,
    kaggleUrl: null,
    behanceUrl: "https://behance.net/kabir-design",
    dribbbleUrl: "https://dribbble.com/kabir",
    contributionScore: 310,
    helpfulAnswersCount: 11,
    challengesCompleted: 4,
    eventsOrganizedCount: 3,
    createdAt: "2025-09-05T00:00:00Z",
    tags: {
      academicYear: "Third Year",
      branch: "MECH",
      languages: ["Python", "JavaScript"],
    },
  },
  {
    id: "u-5",
    email: "sara.khan@college.edu",
    fullName: "Sara Khan",
    profileSlug: "sara-khan",
    avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=sara",
    role: "USER",
    collegeId: "IT2022091",
    collegeEmail: "sara.khan@college.edu",
    branch: "Information Technology",
    year: 4,
    degree: "B.Tech",
    graduationYear: 2026,
    bio: "Web Dev Consultant. Open source enthusiast. React & Node lead.",
    websiteUrl: null,
    githubUrl: "https://github.com/sarakhan",
    linkedinUrl: null,
    xUrl: null,
    instagramUrl: null,
    leetcodeUrl: null,
    codeforcesUrl: null,
    codechefUrl: null,
    kaggleUrl: null,
    behanceUrl: null,
    dribbbleUrl: null,
    contributionScore: 620,
    helpfulAnswersCount: 34,
    challengesCompleted: 11,
    eventsOrganizedCount: 4,
    createdAt: "2024-09-01T00:00:00Z",
    tags: {
      academicYear: "Fourth Year",
      branch: "IT",
      languages: ["JavaScript", "Python", "Go"],
    },
  },
  {
    id: "u-6",
    email: "neil.verma@college.edu",
    fullName: "Neil Verma",
    profileSlug: "neil-verma",
    avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=neil",
    role: "USER",
    collegeId: "CS2020004",
    collegeEmail: "neil.verma@college.edu",
    branch: "Computer Science & Engineering",
    year: 5,
    degree: "Alumni",
    graduationYear: 2024,
    bio: "Software Engineer @ Google. Agora early supporter.",
    websiteUrl: null,
    githubUrl: "https://github.com/neilverma",
    linkedinUrl: null,
    xUrl: null,
    instagramUrl: null,
    leetcodeUrl: null,
    codeforcesUrl: null,
    codechefUrl: null,
    kaggleUrl: null,
    behanceUrl: null,
    dribbbleUrl: null,
    contributionScore: 1250,
    helpfulAnswersCount: 94,
    challengesCompleted: 24,
    eventsOrganizedCount: 12,
    createdAt: "2022-09-01T00:00:00Z",
    tags: {
      academicYear: "Alumni",
      branch: "CSE",
      languages: ["Java", "Python", "Kotlin"],
    },
  },
];

export const mockCommunities: Community[] = [
  {
    id: "c-1",
    name: "AI Club",
    slug: "ai-club",
    description: "The hub for Machine Learning, Deep Learning, and AI projects on campus. Workshops, papers, and hackathons.",
    icon: "🤖",
    banner: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
    category: "Technology",
    memberCount: 145,
    isOfficial: true,
    visibility: "PUBLIC",
    color: "#3b82f6",
    createdAt: "2025-08-01T00:00:00Z",
  },
  {
    id: "c-2",
    name: "Basketball",
    slug: "basketball",
    description: "Official campus basketball community. Organizing matches, court sessions, and inter-college tournaments.",
    icon: "🏀",
    banner: "linear-gradient(135deg, #7c2d12, #ea580c)",
    category: "Sports",
    memberCount: 82,
    isOfficial: false,
    visibility: "PUBLIC",
    color: "#ea580c",
    createdAt: "2025-09-10T00:00:00Z",
  },
  {
    id: "c-3",
    name: "Placements & Internships",
    slug: "placements",
    description: "Placement cell notifications, preparation resources, coding roadmaps, and senior advice archives.",
    icon: "💼",
    banner: "linear-gradient(135deg, #064e3b, #10b981)",
    category: "Careers",
    memberCount: 384,
    isOfficial: true,
    visibility: "PUBLIC",
    color: "#10b981",
    createdAt: "2025-08-05T00:00:00Z",
  },
  {
    id: "c-4",
    name: "Music & Band Club",
    slug: "music",
    description: "A community for singers, instrumentalists, and music producers. Organizing college jam sessions and concerts.",
    icon: "🎵",
    banner: "linear-gradient(135deg, #581c87, #a855f7)",
    category: "Arts",
    memberCount: 95,
    isOfficial: true,
    visibility: "PUBLIC",
    color: "#a855f7",
    createdAt: "2025-08-20T00:00:00Z",
  },
  {
    id: "c-5",
    name: "Entrepreneurship Cell",
    slug: "e-cell",
    description: "Fostering startup culture on campus. Pitch decks, VC interactions, startup mixers, and hackathons.",
    icon: "🚀",
    banner: "linear-gradient(135deg, #0369a1, #0ea5e9)",
    category: "Careers",
    memberCount: 162,
    isOfficial: true,
    visibility: "PUBLIC",
    color: "#0ea5e9",
    createdAt: "2025-09-02T00:00:00Z",
  },
];

export const mockPosts: Post[] = [
  {
    id: "p-1",
    authorId: "u-2",
    author: mockProfiles[1], // Priya Sharma
    type: "DISCUSSION",
    title: "What are your thoughts on ChatGPT-5's leaked training architecture?",
    content: "Rumors say that GPT-5 is using a multi-modal mixture of experts (MoE) system with over 2.5 trillion parameters and is trained extensively on synthetic mathematical datasets. Do you think reinforcement learning from AI feedback (RLAIF) is finally replacing human feedback (RLHF)? Let's discuss!",
    voteCount: 45,
    commentCount: 4,
    isCampusAnnouncement: false,
    createdAt: "2026-07-19T14:30:00Z",
    communities: [mockCommunities[0]], // AI Club
    myVote: null,
    isBookmarked: true,
  },
  {
    id: "p-2",
    authorId: "u-1", // Current User (Aditya)
    author: demoUser,
    type: "RESOURCE",
    title: "PyTorch Deep Learning & CNN Visualizer Toolkit",
    content: "Just open-sourced a PyTorch-based browser tool to inspect CNN layers and weights in real-time. It converts intermediate activations into high-res heatmaps to debug vanishing gradient issues easily. Check out the repository and drop a star if you find it helpful!",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60",
    voteCount: 78,
    commentCount: 2,
    isCampusAnnouncement: false,
    createdAt: "2026-07-18T10:15:00Z",
    communities: [mockCommunities[0], mockCommunities[4]], // AI Club, E-Cell
    myVote: 1,
    isBookmarked: false,
  },
  {
    id: "p-3",
    authorId: "u-2", // Priya
    author: mockProfiles[1],
    type: "POLL",
    title: "Preference for the upcoming Generative AI Bootcamp schedule?",
    content: "We are organizing a 2-day hands-on bootcamp covering LLM fine-tuning using LoRA/QLoRA. We need to decide the dates to avoid clashes with mid-term labs. Please cast your vote!",
    voteCount: 52,
    commentCount: 1,
    isCampusAnnouncement: false,
    createdAt: "2026-07-19T09:00:00Z",
    communities: [mockCommunities[0]],
    pollOptions: [
      { id: "opt-1", option: "This weekend (Saturday & Sunday)", voteCount: 38 },
      { id: "opt-2", option: "Next weekend (Post Lab-exams)", voteCount: 72 },
      { id: "opt-3", option: "Weekdays (5 PM - 8 PM evening sessions)", voteCount: 14 },
    ],
    myVote: null,
    isBookmarked: false,
  },
  {
    id: "p-4",
    authorId: "u-2", // Admin (Priya)
    author: mockProfiles[1],
    type: "DISCUSSION",
    title: "URGENT: Campus-wide Hackathon Registrations Closing Tonight!",
    content: "The registration portal for the Annual College Smart India Hackathon internal rounds will close at 11:59 PM tonight. Teams of 6 are required, with at least one female member. Submit your abstract immediately to prevent disqualification.",
    voteCount: 110,
    commentCount: 5,
    isCampusAnnouncement: true,
    createdAt: "2026-07-19T18:00:00Z",
    communities: [mockCommunities[0], mockCommunities[2]], // AI Club, Placements
    myVote: null,
    isBookmarked: false,
  },
  {
    id: "p-5",
    authorId: "u-4", // Kabir Singh
    author: mockProfiles[3],
    type: "QUESTION",
    title: "Is there any software engineering placement roadmap for mechanical branches?",
    content: "I'm currently in mechanical, but I want to sit for tech placements. I have learned DSA in C++ and made a couple of full-stack projects in Next.js. What other core CS subjects (OS, DBMS, CN) are mandatory, and will recruiters filter me out by default due to my CGPA?",
    voteCount: 23,
    commentCount: 3,
    isCampusAnnouncement: false,
    createdAt: "2026-07-17T08:20:00Z",
    communities: [mockCommunities[2]], // Placements
    myVote: null,
    isBookmarked: false,
  },
];

export const mockComments: Comment[] = [
  {
    id: "cm-1",
    postId: "p-1",
    authorId: "u-1", // Aditya
    author: demoUser,
    parentId: null,
    content: "RLAIF is definitely scaling faster because gathering high-quality human evaluation data is incredibly expensive and slow. But I worry about feedback loops—if an AI is trained on AI feedback, wouldn't errors or biases consolidate and accelerate?",
    voteCount: 12,
    createdAt: "2026-07-19T15:00:00Z",
    myVote: 1,
    replies: [
      {
        id: "cm-2",
        postId: "p-1",
        authorId: "u-2", // Priya
        author: mockProfiles[1],
        parentId: "cm-1",
        content: "That's correct, Aditya. Model collapse is a major research challenge right now. Synthetic data needs to be highly filtered, otherwise the output distribution collapses towards zero variance.",
        voteCount: 8,
        createdAt: "2026-07-19T15:15:00Z",
        myVote: null,
        replies: [
          {
            id: "cm-3",
            postId: "p-1",
            authorId: "u-3", // Rohan
            author: mockProfiles[2],
            parentId: "cm-2",
            content: "What about using constitutional AI layers like Anthropic does? That seems to provide a middle ground.",
            voteCount: 3,
            createdAt: "2026-07-19T15:30:00Z",
            myVote: null,
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: "cm-4",
    postId: "p-1",
    authorId: "u-4", // Kabir
    author: mockProfiles[3],
    parentId: null,
    content: "I just hope GPT-5 handles complex physical/spatial reasoning better. Simulating robotic grasp vectors is impossible with current models.",
    voteCount: 5,
    createdAt: "2026-07-19T16:10:00Z",
    myVote: null,
    replies: [],
  },
  {
    id: "cm-5",
    postId: "p-5",
    authorId: "u-1", // Aditya (answering Mechanical placement query)
    author: demoUser,
    parentId: null,
    content: "As a senior in CS, I can tell you that about 40-50% of the companies visiting campus allow mechanical branches to sit. CGPA cutoffs are usually 8.0+. You must prioritize DBMS (SQL is highly tested) and OS. Learn DBMS transactions and OS CPU scheduling algorithms - they are placement favorites.",
    voteCount: 18,
    createdAt: "2026-07-17T09:30:00Z",
    myVote: 1,
    replies: [
      {
        id: "cm-6",
        postId: "p-5",
        authorId: "u-4", // Kabir
        author: mockProfiles[3],
        parentId: "cm-5",
        content: "Thanks a lot, Aditya! That gives me a clear checklist. I will start preparing SQL queries and indexing tomorrow.",
        voteCount: 4,
        createdAt: "2026-07-17T10:00:00Z",
        myVote: null,
        replies: [],
      },
    ],
  },
];

export const mockEvents: Event[] = [
  {
    id: "ev-1",
    communityId: "c-1",
    community: mockCommunities[0],
    organizerId: "u-2",
    organizer: mockProfiles[1], // Priya
    title: "LLM LoRA Fine-Tuning Bootcamp",
    description: "Hands-on coding workshop teaching you how to fine-tune a Llama-3-8B model on a custom medical Q&A dataset. We will use Hugging Face, TRL, and Unsloth to speed up training on free-tier Google Colab GPUs. Bring your laptops fully charged!",
    coverImage: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&auto=format&fit=crop&q=60",
    locationType: "PHYSICAL",
    location: "Block 3, Computer Lab 4",
    meetingLink: null,
    startDate: "2026-07-25T10:00:00Z",
    endDate: "2026-07-25T16:00:00Z",
    registrationDeadline: "2026-07-24T18:00:00Z",
    capacity: 40,
    status: "UPCOMING",
    memberRegistered: true,
    registeredCount: 32,
    createdAt: "2026-07-15T12:00:00Z",
  },
  {
    id: "ev-2",
    communityId: "c-2",
    community: mockCommunities[1],
    organizerId: "u-3",
    organizer: mockProfiles[2], // Rohan
    title: "Inter-Branch 3v3 Basketball Tournament",
    description: "Calling all players! Fast-paced 3v3 basketball clash on the main campus court. Winner takes home the Campus Cup and 500 points. Registration requires a 4-player team sheet (3 active, 1 sub).",
    coverImage: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&auto=format&fit=crop&q=60",
    locationType: "PHYSICAL",
    location: "Main Sports Court",
    meetingLink: null,
    startDate: "2026-07-20T17:00:00Z",
    endDate: "2026-07-20T21:00:00Z",
    registrationDeadline: "2026-07-20T12:00:00Z",
    capacity: 16, // teams
    status: "ONGOING",
    memberRegistered: false,
    registeredCount: 14,
    createdAt: "2026-07-10T10:00:00Z",
  },
  {
    id: "ev-3",
    communityId: "c-3",
    community: mockCommunities[2],
    organizerId: "u-2",
    organizer: mockProfiles[1],
    title: "Mock Technical Interview Marathon",
    description: "Seniors are conducting mock system design and coding interviews for placement-eligible students. Perfect practice for upcoming company visits. Scheduled slots will be sent to registered candidates.",
    coverImage: null,
    locationType: "ONLINE",
    location: "Google Meet",
    meetingLink: "https://meet.google.com/abc-defg-hij",
    startDate: "2026-07-28T14:00:00Z",
    endDate: "2026-07-28T20:00:00Z",
    registrationDeadline: "2026-07-27T23:59:00Z",
    capacity: null, // Unlimited
    status: "UPCOMING",
    memberRegistered: false,
    registeredCount: 88,
    createdAt: "2026-07-18T10:00:00Z",
  },
];

export const mockChallenges: Challenge[] = [
  {
    id: "ch-1",
    communityId: "c-1",
    community: mockCommunities[0],
    title: "Edge Model Quantization Challenge",
    description: "Take a standard Llama-3-8B model and quantize it to 4-bit and 2-bit GGUF formats. Optimize for Raspberry Pi latency metrics.",
    difficulty: "HARD",
    submissionType: "LINK",
    attachments: ["quantization-guide.pdf"],
    winnerCount: 3,
    status: "ACTIVE",
    startDate: "2026-07-15T00:00:00Z",
    endDate: "2026-07-30T23:59:00Z",
    points: 250,
    memberSubmitted: false,
    submissionCount: 12,
    createdAt: "2026-07-14T10:00:00Z",
  },
  {
    id: "ch-2",
    communityId: "c-3",
    community: mockCommunities[2],
    title: "14-Day LeetCode Daily Challenge Streak",
    description: "Solve the daily LeetCode problem every day for 14 days straight. Submit screenshot URLs and your LeetCode handle.",
    difficulty: "MEDIUM",
    submissionType: "TEXT",
    attachments: [],
    winnerCount: 10,
    status: "ACTIVE",
    startDate: "2026-07-10T00:00:00Z",
    endDate: "2026-07-24T23:59:00Z",
    points: 100,
    memberSubmitted: true,
    submissionCount: 45,
    createdAt: "2026-07-09T08:00:00Z",
  },
  {
    id: "ch-3",
    communityId: "c-2",
    community: mockCommunities[1],
    title: "3v3 Campus Basketball Shootout",
    description: "Form a team of 3 and participate in the quick shootout tournament. Register your team name and player handles below.",
    difficulty: "EASY",
    submissionType: "TEXT",
    attachments: [],
    winnerCount: 1,
    status: "ACTIVE",
    startDate: "2026-07-16T00:00:00Z",
    endDate: "2026-07-28T23:59:00Z",
    points: 150,
    memberSubmitted: false,
    submissionCount: 8,
    createdAt: "2026-07-15T12:00:00Z",
  },
  {
    id: "ch-4",
    communityId: "c-5",
    community: mockCommunities[4],
    title: "Startup Pitch Deck Hackathon",
    description: "Submit a 5-slide pitch deck for a startup concept solving a college student problem. Judged by business faculty leads.",
    difficulty: "MEDIUM",
    submissionType: "LINK",
    attachments: ["pitch-deck-template.pdf"],
    winnerCount: 3,
    status: "ACTIVE",
    startDate: "2026-07-12T00:00:00Z",
    endDate: "2026-07-26T23:59:00Z",
    points: 200,
    memberSubmitted: false,
    submissionCount: 18,
    createdAt: "2026-07-11T10:00:00Z",
  },
  {
    id: "ch-5",
    communityId: "c-4",
    community: mockCommunities[3],
    title: "Acoustic Cover Song Submission",
    description: "Record a short acoustic cover of any popular song and upload a drive link. Win points and a feature banner on the Music Feed.",
    difficulty: "EASY",
    submissionType: "LINK",
    attachments: [],
    winnerCount: 3,
    status: "ACTIVE",
    startDate: "2026-07-18T00:00:00Z",
    endDate: "2026-07-29T23:59:00Z",
    points: 100,
    memberSubmitted: false,
    submissionCount: 5,
    createdAt: "2026-07-17T08:00:00Z",
  },
];

export const mockResources: Resource[] = [
  {
    id: "r-1",
    communityId: "c-1",
    community: mockCommunities[0],
    title: "Annotated Transformer Paper & Implementation",
    description: "A line-by-line PyTorch implementation of the landmark 'Attention Is All You Need' paper. Extremely detailed explanations.",
    url: "https://nlp.seas.harvard.edu/annotated-transformer/",
    category: "Link",
    createdAt: "2026-07-10T09:00:00Z",
  },
  {
    id: "r-2",
    communityId: "c-3",
    community: mockCommunities[2],
    title: "Operating Systems & Networking Placement Notes",
    description: "Syllabus cheatsheet summarizing CPU Scheduling, Virtual Memory, TCP Handshake, and OSI model concepts for quick review.",
    url: "https://drive.google.com/file/d/os-notes-agora/view",
    category: "PDF",
    createdAt: "2026-07-15T11:00:00Z",
  },
  {
    id: "r-3",
    communityId: "c-3",
    community: mockCommunities[2],
    title: "FAANG System Design Interview Sandbox",
    description: "Curated github repository with open-source diagrams explaining Netflix, WhatsApp, and Uber architecture setups.",
    url: "https://github.com/donnemartin/system-design-primer",
    category: "Github",
    createdAt: "2026-07-12T08:30:00Z",
  },
];

export const mockNotifications: Notification[] = [
  {
    id: "nt-1",
    profileId: "u-current",
    title: "New reply in AI Club discussion",
    content: "Priya Sharma replied to your comment on ChatGPT-5 architecture.",
    isRead: false,
    link: "/p/p-1",
    createdAt: "2026-07-19T15:15:00Z",
  },
  {
    id: "nt-2",
    profileId: "u-current",
    title: "Challenge registered successfully",
    content: "Your submission for LeetCode Streak has been evaluated. +100 points earned!",
    isRead: true,
    link: "/challenges",
    createdAt: "2026-07-16T12:00:00Z",
  },
  {
    id: "nt-3",
    profileId: "u-current",
    title: "Official Announcement published",
    content: "AI Club published campus-wide alert: Hackathon registrations closing tonight.",
    isRead: false,
    link: "/p/p-4",
    createdAt: "2026-07-19T18:01:00Z",
  },
];
