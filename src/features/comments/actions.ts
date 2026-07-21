"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addCommentAction(
  postId: string,
  profileId: string,
  parentId: string | null,
  content: string
) {
  try {
    const comment = await prisma.comment.create({
      data: {
        postId,
        authorId: profileId,
        parentId,
        content,
      },
      include: {
        author: true,
      },
    });

    // Increment cached comment count on Post
    await prisma.post.update({
      where: { id: postId },
      data: {
        commentCount: {
          increment: 1,
        },
      },
    });

    // Increment author's contribution score
    await prisma.profile.update({
      where: { id: profileId },
      data: {
        contributionScore: {
          increment: 5,
        },
      },
    });

    revalidatePath(`/p/${postId}`);
    return { success: true, data: comment };
  } catch (error: any) {
    console.error("Error in addCommentAction:", error);
    return { success: false, error: error.message };
  }
}

export async function voteCommentAction(commentId: string, profileId: string, value: number) {
  try {
    const existingVote = await prisma.vote.findUnique({
      where: {
        profileId_commentId: {
          profileId,
          commentId,
        },
      },
    });

    let voteDifference = 0;

    if (existingVote) {
      if (existingVote.value === value) {
        await prisma.vote.delete({
          where: {
            profileId_commentId: {
              profileId,
              commentId,
            },
          },
        });
        voteDifference = -value;
      } else {
        await prisma.vote.update({
          where: {
            profileId_commentId: {
              profileId,
              commentId,
            },
          },
          data: {
            value,
          },
        });
        voteDifference = value * 2;
      }
    } else {
      await prisma.vote.create({
        data: {
          profileId,
          commentId,
          value,
        },
      });
      voteDifference = value;
    }

    const updatedComment = await prisma.comment.update({
      where: { id: commentId },
      data: {
        voteCount: {
          increment: voteDifference,
        },
      },
    });

    return { success: true, data: updatedComment };
  } catch (error: any) {
    console.error("Error in voteCommentAction:", error);
    return { success: false, error: error.message };
  }
}
