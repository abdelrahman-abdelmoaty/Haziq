import { create } from "zustand";
import { Conversation } from "./types";

interface ConversationStore {
  // State
  conversations: Conversation[];
  currentConversationId: string | null;

  // Actions
  setConversations: (conversations: Conversation[]) => void;
  setCurrentConversationId: (id: string | null) => void;
  hydrate: (data: {
    conversations: Conversation[];
    currentConversationId?: string | null;
  }) => void;
}

export const useConversationStore = create<ConversationStore>(set => ({
  // Initial state
  conversations: [],
  currentConversationId: null,

  // Actions
  setConversations: conversations => set({ conversations }),
  setCurrentConversationId: id => set({ currentConversationId: id }),

  // Hydrate from server data
  hydrate: data =>
    set({
      conversations: data.conversations,
      currentConversationId: data.currentConversationId ?? null,
    }),
}));

// Helper hooks
export const useConversations = () =>
  useConversationStore(state => state.conversations);

export const useCurrentConversationId = () =>
  useConversationStore(state => state.currentConversationId);
