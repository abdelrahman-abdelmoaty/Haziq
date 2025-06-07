import MainChatArea from "@/components/chat/main-chat-area";

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  return <MainChatArea conversation={null} />;
}
