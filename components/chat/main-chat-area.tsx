"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { Conversation, Message, Role } from "@/lib/types";

import { WelcomeChat } from "./welcome-chat";
import { MessageList } from "./message-list";
import { ChatInputForm } from "./chat-input-form";
import { useConversationStore } from "@/lib/store";
import { usePathname } from "next/navigation";

export default function MainChatArea({
  conversation,
}: {
  conversation: Conversation | null;
}) {
  const { setConversations, conversations } = useConversationStore();
  const [files, setFiles] = useState<FileList | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    status,
    setMessages,
    setInput,
    stop,
  } = useChat({
    api: "/api/chat",
    initialMessages:
      conversation?.messages.map(message => ({
        id: message.id,
        role: message.role as Role,
        content: message.content,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        experimental_attachments: message.attachments as any,
      })) || [],
    body: {
      conversationId: conversation?.id || null,
    },
    onResponse: response => {
      const responseConversationId = response.headers.get("x-conversation-id");
      if (responseConversationId && !conversation?.id) {
        window.history.pushState({}, "", `/chat/${responseConversationId}`);

        // Use the input text as the chat name
        const chatName = input || "New Chat";

        const newMessages: Message[] = messages.map(message => ({
          id: message.id,
          role: message.role as Role,
          content: message.content,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          attachments: message.experimental_attachments as any,
          conversationId: responseConversationId,
          createdAt: new Date(),
          userId: "",
        }));

        const newChat: Conversation = {
          id: responseConversationId,
          name: chatName,
          messages: newMessages,
          createdAt: new Date(),
          updatedAt: new Date(),
          userId: "",
        };
        setConversations([newChat, ...conversations]);
      }
    },
    onError: error => {
      if (error.name === "TypeError") {
        return;
      }

      try {
        const errorData = JSON.parse(error.message);
        if (errorData.error === "Daily message limit reached") {
          toast.error("Daily message limit reached", {
            description: `You've used ${errorData.messageCount}/${errorData.messageLimit} messages today. Upgrade to continue chatting.`,
            action: {
              label: "Upgrade",
              onClick: () => window.open("/pricing", "_blank"),
            },
          });
        }
      } catch {
        console.log(error);
      }
    },
  });

  const handlePromptSelect = (prompt: string) => {
    setInput(prompt);
    handleSubmit();
  };

  const isSubmitting = status === "streaming" || status === "submitted";

  useEffect(() => {
    if (pathname === "/chat") {
      setMessages([]);
    }
  }, [pathname, setMessages]);

  return (
    <div className="w-full flex flex-col h-full">
      <div className="flex h-full flex-col border-0 rounded-none shadow-none bg-background">
        <div className="flex-1 p-0 overflow-hidden relative">
          {messages.length === 0 ? (
            <WelcomeChat onPromptSelect={handlePromptSelect} />
          ) : (
            <MessageList messages={messages} isLoading={isSubmitting} />
          )}
        </div>

        <Separator />

        <div className="p-4 bg-background">
          <ChatInputForm
            input={input}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            files={files}
            fileInputRef={fileInputRef}
            setFiles={setFiles}
            stop={stop}
          />
        </div>
      </div>
    </div>
  );
}
