import "server-only";

import { prisma } from "@/lib/db";
import { auth } from "@/app/(app)/(auth)/auth";
import { useConversationStore } from "@/lib/store";

export const getConversations = async () => {
  try {
    const session = await auth();
    if (!session?.user) {
      return { error: "Unauthorized" };
    }

    const conversations = await prisma.conversation.findMany({
      where: {
        userId: session.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      include: {
        messages: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    // Transform the conversations to match the expected types
    const transformedConversations = conversations.map(conversation => ({
      ...conversation,
      messages: conversation.messages.map(message => ({
        ...message,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        attachments: message.attachments as any,
      })),
    }));

    return { conversations: transformedConversations };
  } catch (error) {
    console.error("Failed to fetch conversations:", error);
    return { error: "Failed to fetch conversations" };
  }
};

export const getConversation = async (conversationId: string) => {
  try {
    const session = await auth();
    if (!session?.user) {
      return { error: "Unauthorized" };
    }

    const conversation = await prisma.conversation.findUnique({
      where: {
        id: conversationId,
        userId: session.user.id,
      },
      include: {
        messages: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    if (!conversation) {
      return { error: "Conversation not found" };
    }

    // Transform the conversation to match the expected types
    const transformedConversation = {
      ...conversation,
      messages: conversation.messages.map(message => ({
        ...message,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        attachments: message.attachments as any,
      })),
    };

    return { conversation: transformedConversation };
  } catch (error) {
    console.error("Failed to fetch conversation:", error);
    return { error: "Failed to fetch conversation" };
  }
};

export const deleteConversation = async (conversationId: string) => {
  try {
    const session = await auth();
    if (!session?.user) {
      return { error: "Unauthorized" };
    }

    // Check if the conversation belongs to the user
    const conversation = await prisma.conversation.findUnique({
      where: {
        id: conversationId,
        userId: session.user.id,
      },
    });

    if (!conversation) {
      return { error: "Conversation not found or unauthorized" };
    }

    // Delete the conversation (messages will be deleted automatically due to CASCADE)
    await prisma.conversation.delete({
      where: {
        id: conversationId,
      },
    });

    return { success: "Conversation deleted successfully" };
  } catch (error) {
    console.error("Failed to delete conversation:", error);
    return { error: "Failed to delete conversation" };
  }
};

export const deleteAllConversations = async () => {
  try {
    const session = await auth();
    if (!session?.user) {
      return { error: "Unauthorized" };
    }

    // Delete all conversations for the user (messages will be deleted automatically due to CASCADE)
    await prisma.conversation.deleteMany({
      where: {
        userId: session.user.id,
      },
    });

    return { success: "All conversations deleted successfully" };
  } catch (error) {
    console.error("Failed to delete all conversations:", error);
    return { error: "Failed to delete all conversations" };
  }
};
