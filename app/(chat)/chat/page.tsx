import { redirect } from "next/navigation";
import { auth } from "@/app/(app)/(auth)/auth";
import { getConversations } from "@/server/conversation";
import { ExtendedSession } from "@/lib/types";
import MainChatArea from "@/components/chat/main-chat-area";
import ErrorPage from "@/components/error-page";

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  const session = (await auth()) as ExtendedSession;

  if (!session?.user) {
    redirect("/sign-in");
  }

  const { conversations, error } = await getConversations();

  if (error || !conversations) {
    return <ErrorPage error={error || "Failed to fetch conversations"} />;
  }

  return <MainChatArea conversation={null} />;
}
