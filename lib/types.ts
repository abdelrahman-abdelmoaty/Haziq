import { Session } from "next-auth";
import { Subscription, Account } from "@prisma/client";

export interface Message {
  id: string;
  role: string;
  content: string;
  attachments?: Array<{
    name: string;
    contentType: string;
    size?: number;
    url?: string;
  }> | null;
  conversationId: string | null;
  createdAt: Date;
  userId: string;
}

export interface Conversation {
  id: string;
  name: string | null;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  messages: Message[];
}

export type Role = "user" | "assistant" | "system";

export interface User {
  id: string;
  name: string | null;
  email: string;
  subscription?: Subscription | null;
}

export interface UserWithAccounts {
  id: string;
  name: string | null;
  email: string;
  password?: string | null;
  subscription?: Subscription | null;
  accounts?: Account[];
}

export interface ExtendedSession extends Session {
  user: Session["user"] & {
    id: string;
    subscription?: Subscription | null;
  };
}
