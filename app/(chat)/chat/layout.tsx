import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { ConversationHydrationServer } from "@/components/chat/conversation-hydration-server";

export default async function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ConversationHydrationServer />
      <div className="flex h-screen bg-background">
        <ChatSidebar />
        <div className="flex-1">{children}</div>
      </div>
    </>
  );
}
