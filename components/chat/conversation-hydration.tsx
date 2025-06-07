"use client";

import { useEffect } from "react";
import { useConversationStore } from "../../lib/store";
import { Conversation } from "../../lib/types";

export function ConversationHydration({
  conversations,
}: {
  conversations: Conversation[];
}) {
  const hydrate = useConversationStore(state => state.hydrate);

  useEffect(() => {
    if (conversations) {
      hydrate({ conversations, currentConversationId: null });
    }
  }, [hydrate, conversations]);

  return null;
}
