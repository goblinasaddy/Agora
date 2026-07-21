"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitChallengeAction(
  challengeId: string,
  profileId: string,
  submission: string
) {
  try {
    const chall = await prisma.challenge.findUnique({
      where: { id: challengeId },
    });

    const sub = await prisma.challengeSubmission.create({
      data: {
        challengeId,
        profileId,
        submission,
      },
    });

    // Award score and increment solves count
    await prisma.profile.update({
      where: { id: profileId },
      data: {
        contributionScore: {
          increment: chall?.points || 100,
        },
        challengesCompleted: {
          increment: 1,
        },
      },
    });

    // Notify user
    await prisma.notification.create({
      data: {
        profileId,
        title: "Challenge Submitted!",
        content: `Your solve has been sent. +${chall?.points || 100} points awarded!`,
        link: "/challenges",
      },
    });

    revalidatePath("/challenges");
    return { success: true, data: sub };
  } catch (error: any) {
    console.error("Error in submitChallengeAction:", error);
    return { success: false, error: error.message };
  }
}
