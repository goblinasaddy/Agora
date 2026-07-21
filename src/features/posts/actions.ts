"use server";

import { prisma } from "@/lib/prisma";
import { PostType } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function getPosts(options?: {
  filterType?: PostType | "ALL";
  communitySlug?: string;
  profileId?: string;
  bookmarkedByProfileId?: string;
}) {
  try {
    const whereClause: any = {};

    // Filter by post type
    if (options?.filterType && options.filterType !== "ALL") {
      whereClause.type = options.filterType;
    }

    // Filter by community slug
    if (options?.communitySlug) {
      whereClause.communities = {
        some: {
          community: {
            slug: options.communitySlug,
          },
        },
      };
    }

    // Filter by author profile ID
    if (options?.profileId) {
      whereClause.authorId = options.profileId;
    }

    // Filter by bookmarks
    if (options?.bookmarkedByProfileId) {
      whereClause.bookmarks = {
        some: {
          profileId: options.bookmarkedByProfileId,
        },
      };
    }

    const posts = await prisma.post.findMany({
      where: whereClause,
      include: {
        author: true,
        communities: {
          include: {
            community: true,
          },
        },
        pollOptions: true,
        votes: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return { success: true, data: posts };
  } catch (error: any) {
    console.error("Error in getPosts Server Action:", error);
    return { success: false, error: error.message };
  }
}

export async function createPostAction(
  profileId: string,
  data: {
    title: string;
    content: string;
    type: PostType;
    communitySlugs: string[];
    imageUrl?: string | null;
  }
) {
  try {
    const post = await prisma.post.create({
      data: {
        authorId: profileId,
        title: data.title,
        content: data.content,
        type: data.type,
        imageUrl: data.imageUrl || null,
        isCampusAnnouncement: false, // Set to true only if author role is checked as ADMIN
        communities: {
          create: data.communitySlugs.map((slug) => ({
            community: {
              connect: { slug },
            },
          })),
        },
      },
      include: {
        communities: {
          include: {
            community: true,
          },
        },
      },
    });

    // Update author's contribution score
    await prisma.profile.update({
      where: { id: profileId },
      data: {
        contributionScore: {
          increment: 10,
        },
      },
    });

    revalidatePath("/");
    return { success: true, data: post };
  } catch (error: any) {
    console.error("Error in createPostAction:", error);
    return { success: false, error: error.message };
  }
}

export async function votePostAction(postId: string, profileId: string, value: number) {
  try {
    // Check if vote already exists
    const existingVote = await prisma.vote.findUnique({
      where: {
        profileId_postId: {
          profileId,
          postId,
        },
      },
    });

    let voteDifference = 0;

    if (existingVote) {
      if (existingVote.value === value) {
        // Remove vote
        await prisma.vote.delete({
          where: {
            profileId_postId: {
              profileId,
              postId,
            },
          },
        });
        voteDifference = -value;
      } else {
        // Change vote value
        await prisma.vote.update({
          where: {
            profileId_postId: {
              profileId,
              postId,
            },
          },
          data: {
            value,
          },
        });
        voteDifference = value * 2;
      }
    } else {
      // Create new vote record
      await prisma.vote.create({
        data: {
          profileId,
          postId,
          value,
        },
      });
      voteDifference = value;
    }

    // Update cached post voteCount
    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: {
        voteCount: {
          increment: voteDifference,
        },
      },
    });

    revalidatePath(`/p/${postId}`);
    revalidatePath("/");
    return { success: true, data: updatedPost };
  } catch (error: any) {
    console.error("Error in votePostAction:", error);
    return { success: false, error: error.message };
  }
}

export async function toggleBookmarkPostAction(postId: string, profileId: string) {
  try {
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        profileId_postId: {
          profileId,
          postId,
        },
      },
    });

    if (existingBookmark) {
      await prisma.bookmark.delete({
        where: {
          profileId_postId: {
            profileId,
            postId,
          },
        },
      });
      return { success: true, bookmarked: false };
    } else {
      await prisma.bookmark.create({
        data: {
          profileId,
          postId,
        },
      });
      return { success: true, bookmarked: true };
    }
  } catch (error: any) {
    console.error("Error in toggleBookmarkPostAction:", error);
    return { success: false, error: error.message };
  }
}
