import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/app/(app)/(auth)/auth";
import { prisma } from "@/lib/db";
import { openai } from "@ai-sdk/openai";
import { streamText, convertToCoreMessages } from "ai";
import { saveChat } from "@/server/chat";
import { getUserById } from "@/server/user";
import { canSendMessage } from "@/server/usage";

const model = openai("gpt-4o");

export async function POST(req: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user || !session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { messages, conversationId } = await req.json();

    // Get user subscription
    const { user, error } = await getUserById(session.user.id);

    if (!user || error) {
      return NextResponse.json({ error }, { status: 404 });
    }

    // Check if user can send messages
    const { canSend, usage, error: usageError } = await canSendMessage();

    if (usageError) {
      return NextResponse.json({ error: usageError }, { status: 500 });
    }

    if (!canSend && usage) {
      return NextResponse.json(
        {
          error: "Daily message limit reached",
          messageCount: usage.messageCount,
          messageLimit: usage.messageLimit,
          planId: usage.planId,
          remainingMessages: usage.remainingMessages,
        },
        { status: 403 }
      );
    }

    let conversation;
    if (conversationId) {
      // Get existing conversation
      conversation = await prisma.conversation.findUnique({
        where: { id: conversationId },
      });

      if (!conversation || conversation.userId !== user.id) {
        return NextResponse.json(
          { error: "Conversation not found" },
          { status: 404 }
        );
      }
    } else {
      // Create new conversation
      conversation = await prisma.conversation.create({
        data: {
          userId: user.id,
          name: messages[0].content.slice(0, 100),
        },
      });
    }

    // Save user message to database
    const lastMessage = messages[messages.length - 1];
    await prisma.message.create({
      data: {
        content: lastMessage.content,
        role: "user",
        userId: user.id,
        conversationId: conversation.id,
        attachments: lastMessage.experimental_attachments
          ? lastMessage.experimental_attachments.map(
              (attachment: {
                name: string;
                contentType: string;
                size: number;
                url: string;
              }) => ({
                name: attachment.name,
                contentType: attachment.contentType,
                size: attachment.size,
                url: attachment.url,
              })
            )
          : null,
      },
    });

    // Generate AI response
    const response = streamText({
      model,
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant. You are Haziq AI chat app. When users send images or files, analyze them and provide helpful responses about the content.",
        },
        ...convertToCoreMessages(messages),
      ],
      onFinish: async message => {
        await saveChat({
          conversationId: conversation.id,
          content: message.text,
          role: "assistant",
        });
      },
    });

    // Create headers with conversation ID
    const headers = new Headers();
    headers.append("x-conversation-id", conversation.id);

    // Return the stream response
    return response.toDataStreamResponse({ headers });
  } catch (error) {
    console.error("Error in chat API:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
