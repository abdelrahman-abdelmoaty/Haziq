import { ChatSidebar } from "@/components/chat/chat-sidebar";
import ErrorPage from "@/components/error-page";
import { ConversationHydration } from "@/lib/conversation-hydration";
import { getConversations } from "@/server/conversation";

export default async function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { conversations, error } = await getConversations();

  if (error || !conversations) {
    return <ErrorPage error={error || "Failed to fetch conversations"} />;
  }

  return (
    <>
      <ConversationHydration conversations={conversations} />
      <div className="flex h-screen bg-background">
        <ChatSidebar />
        <div className="flex-1">{children}</div>
      </div>
    </>
  );
}
