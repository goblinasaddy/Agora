-- ==========================================
-- AGORA CORE DATABASE SCHEMA & TRIGGERS
-- ==========================================

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    username TEXT UNIQUE NOT NULL,
    avatar_url TEXT,
    year INT DEFAULT 1,
    branch TEXT,
    languages TEXT[] DEFAULT '{}',
    contribution_score INT DEFAULT 20, -- Starts with +20 for account creation
    challenges_completed INT DEFAULT 0,
    is_profile_completed BOOLEAN DEFAULT FALSE,
    bio TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Communities Table
CREATE TABLE IF NOT EXISTS public.communities (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    banner TEXT,
    icon TEXT,
    is_official BOOLEAN DEFAULT FALSE,
    member_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Community Members Join Table
CREATE TABLE IF NOT EXISTS public.community_members (
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    community_id TEXT REFERENCES public.communities(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (profile_id, community_id)
);

-- 4. Posts Table
CREATE TABLE IF NOT EXISTS public.posts (
    id TEXT PRIMARY KEY,
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('DISCUSSION', 'QUESTION', 'POLL', 'RESOURCE')),
    upvotes INT DEFAULT 1,
    downvotes INT DEFAULT 0,
    is_campus_announcement BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Post Communities Join Table
CREATE TABLE IF NOT EXISTS public.post_communities (
    post_id TEXT REFERENCES public.posts(id) ON DELETE CASCADE,
    community_id TEXT REFERENCES public.communities(id) ON DELETE CASCADE,
    PRIMARY KEY (post_id, community_id)
);

-- 6. Comments Table
CREATE TABLE IF NOT EXISTS public.comments (
    id TEXT PRIMARY KEY,
    post_id TEXT REFERENCES public.posts(id) ON DELETE CASCADE,
    author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    parent_id TEXT REFERENCES public.comments(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Events Table
CREATE TABLE IF NOT EXISTS public.events (
    id TEXT PRIMARY KEY,
    community_id TEXT REFERENCES public.communities(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    location TEXT,
    start_date TIMESTAMPTZ NOT NULL,
    end_date TIMESTAMPTZ NOT NULL,
    points INT DEFAULT 30,
    status TEXT DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Event RSVPs Join Table
CREATE TABLE IF NOT EXISTS public.event_rsvps (
    event_id TEXT REFERENCES public.events(id) ON DELETE CASCADE,
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (event_id, profile_id)
);

-- 9. Challenges Table
CREATE TABLE IF NOT EXISTS public.challenges (
    id TEXT PRIMARY KEY,
    community_id TEXT REFERENCES public.communities(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    difficulty TEXT NOT NULL CHECK (difficulty IN ('EASY', 'MEDIUM', 'HARD')),
    submission_type TEXT NOT NULL,
    attachments TEXT[] DEFAULT '{}',
    points INT DEFAULT 100,
    status TEXT DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Challenge Submissions Join Table
CREATE TABLE IF NOT EXISTS public.challenge_submissions (
    challenge_id TEXT REFERENCES public.challenges(id) ON DELETE CASCADE,
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    submission_content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (challenge_id, profile_id)
);


-- ==========================================
-- SCORING ENGINE TRIGGERS (PL/pgSQL)
-- ==========================================

-- A. Auto Sync Auth User to Public Profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, username, avatar_url, contribution_score)
    VALUES (
        new.id,
        new.email,
        coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
        coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
        'https://api.dicebear.com/7.x/adventurer/svg?seed=' || new.id::text,
        20 -- ACCOUNT_CREATED (+20)
    );
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- B. Auto Complete Profile Tracker
CREATE OR REPLACE FUNCTION public.handle_profile_completion()
RETURNS TRIGGER AS $$
BEGIN
    IF (old.branch IS NULL AND new.branch IS NOT NULL) OR
       (old.year IS NULL AND new.year IS NOT NULL) OR
       (old.bio IS NULL AND new.bio IS NOT NULL) THEN
        -- Check if all completed
        IF new.branch IS NOT NULL AND new.year IS NOT NULL AND new.bio IS NOT NULL THEN
            IF NOT old.is_profile_completed THEN
                new.contribution_score = new.contribution_score + 30; -- COMPLETE_PROFILE (+30)
                new.is_profile_completed = true;
            END IF;
        END IF;
    END IF;
    RETURN new;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_profile_completed
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_profile_completion();


-- C. Community Joins/Leaves scoring & member increments
CREATE OR REPLACE FUNCTION public.handle_community_join()
RETURNS TRIGGER AS $$
BEGIN
    -- Increment score
    UPDATE public.profiles
    SET contribution_score = contribution_score + 5 -- JOIN_COMMUNITY (+5)
    WHERE id = new.profile_id;
    
    -- Increment member counter
    UPDATE public.communities
    SET member_count = member_count + 1
    WHERE id = new.community_id;
    
    RETURN new;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_community_joined
    AFTER INSERT ON public.community_members
    FOR EACH ROW EXECUTE FUNCTION public.handle_community_join();


CREATE OR REPLACE FUNCTION public.handle_community_leave()
RETURNS TRIGGER AS $$
BEGIN
    -- Decrement score
    UPDATE public.profiles
    SET contribution_score = greatest(0, contribution_score - 5)
    WHERE id = old.profile_id;
    
    -- Decrement member counter
    UPDATE public.communities
    SET member_count = greatest(0, member_count - 1)
    WHERE id = old.community_id;
    
    RETURN old;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_community_left
    AFTER DELETE ON public.community_members
    FOR EACH ROW EXECUTE FUNCTION public.handle_community_leave();


-- D. Post Creation score increments
CREATE OR REPLACE FUNCTION public.handle_post_creation()
RETURNS TRIGGER AS $$
DECLARE
    points_to_add INT := 10; -- default DISCUSSION (+10)
BEGIN
    IF new.type = 'RESOURCE' THEN
        points_to_add := 20; -- CREATE_RESOURCE (+20)
    ELSIF new.type = 'QUESTION' THEN
        points_to_add := 12; -- CREATE_QUESTION (+12)
    ELSIF new.type = 'POLL' THEN
        points_to_add := 8;  -- CREATE_POLL (+8)
    END IF;

    UPDATE public.profiles
    SET contribution_score = contribution_score + points_to_add
    WHERE id = new.author_id;

    RETURN new;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_post_created
    AFTER INSERT ON public.posts
    FOR EACH ROW EXECUTE FUNCTION public.handle_post_creation();


-- E. Comment/Reply score increments
CREATE OR REPLACE FUNCTION public.handle_comment_creation()
RETURNS TRIGGER AS $$
DECLARE
    points_to_add INT := 3; -- default COMMENT (+3)
BEGIN
    IF new.parent_id IS NOT NULL THEN
        points_to_add := 2; -- REPLY (+2)
    END IF;

    UPDATE public.profiles
    SET contribution_score = contribution_score + points_to_add
    WHERE id = new.author_id;

    RETURN new;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_comment_created
    AFTER INSERT ON public.comments
    FOR EACH ROW EXECUTE FUNCTION public.handle_comment_creation();


-- F. Event RSVPs score increments
CREATE OR REPLACE FUNCTION public.handle_event_rsvp_insert()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.profiles
    SET contribution_score = contribution_score + 30 -- PARTICIPATE_EVENT (+30)
    WHERE id = new.profile_id;
    RETURN new;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_event_rsvp_added
    AFTER INSERT ON public.event_rsvps
    FOR EACH ROW EXECUTE FUNCTION public.handle_event_rsvp_insert();


CREATE OR REPLACE FUNCTION public.handle_event_rsvp_delete()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.profiles
    SET contribution_score = greatest(0, contribution_score - 30)
    WHERE id = old.profile_id;
    RETURN old;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_event_rsvp_removed
    AFTER DELETE ON public.event_rsvps
    FOR EACH ROW EXECUTE FUNCTION public.handle_event_rsvp_delete();


-- G. Challenge Submission score increments
CREATE OR REPLACE FUNCTION public.handle_challenge_submission()
RETURNS TRIGGER AS $$
DECLARE
    challenge_points INT := 100;
BEGIN
    SELECT points INTO challenge_points
    FROM public.challenges
    WHERE id = new.challenge_id;

    UPDATE public.profiles
    SET contribution_score = contribution_score + challenge_points + 100, -- SOLVE_CHALLENGE (+100) + challenge points
        challenges_completed = challenges_completed + 1
    WHERE id = new.profile_id;

    RETURN new;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_challenge_submitted
    AFTER INSERT ON public.challenge_submissions
    FOR EACH ROW EXECUTE FUNCTION public.handle_challenge_submission();
