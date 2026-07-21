"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addResourceAction(
  communityId: string,
  profileId: string,
  data: {
    title: string;
    description?: string | null;
    url: string;
    category: string;
  }
) {
  try {
    const res = await prisma.resource.create({
      data: {
        communityId,
        title: data.title,
        description: data.description || null,
        url: data.url,
        category: data.category,
      },
    });

    // Increment profile's contribution points
    await prisma.profile.update({
      where: { id: profileId },
      data: {
        contributionScore: {
          increment: 15,
        },
      },
    });

    revalidatePath("/resources");
    return { success: true, data: res };
  } catch (error: any) {
    console.error("Error in addResourceAction:", error);
    return { success: false, error: error.message };
  }
}
