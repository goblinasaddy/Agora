"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function registerForEventAction(eventId: string, profileId: string) {
  try {
    // Check if registration already exists
    const existing = await prisma.eventRegistration.findUnique({
      where: {
        eventId_profileId: {
          eventId,
          profileId,
        },
      },
    });

    if (existing) {
      return { success: true, message: "Already registered" };
    }

    // Check capacity
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        _count: {
          select: { registrations: true },
        },
      },
    });

    if (event?.capacity && event._count.registrations >= event.capacity) {
      return { success: false, error: "Event capacity has been reached." };
    }

    const reg = await prisma.eventRegistration.create({
      data: {
        eventId,
        profileId,
      },
    });

    // Notify user
    await prisma.notification.create({
      data: {
        profileId,
        title: "Event Registered!",
        content: `You have successfully RSVP'd for "${event?.title || 'the event'}"`,
        link: "/events",
      },
    });

    revalidatePath("/events");
    return { success: true, data: reg };
  } catch (error: any) {
    console.error("Error in registerForEventAction:", error);
    return { success: false, error: error.message };
  }
}

export async function unregisterFromEventAction(eventId: string, profileId: string) {
  try {
    await prisma.eventRegistration.delete({
      where: {
        eventId_profileId: {
          eventId,
          profileId,
        },
      },
    });

    revalidatePath("/events");
    return { success: true };
  } catch (error: any) {
    console.error("Error in unregisterFromEventAction:", error);
    return { success: false, error: error.message };
  }
}
