import MainChatAreaServer from "@/components/chat/main-chat-area-server";

export default async function ChatPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const conversationSlug = (await params).slug;
  return <MainChatAreaServer conversationSlug={conversationSlug} />;
}
