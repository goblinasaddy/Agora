"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateProfileAction(profileId: string, fields: any) {
  try {
    const profile = await prisma.profile.update({
      where: { id: profileId },
      data: fields,
    });

    revalidatePath("/profile");
    return { success: true, data: profile };
  } catch (error: any) {
    console.error("Error in updateProfileAction:", error);
    return { success: false, error: error.message };
  }
}
