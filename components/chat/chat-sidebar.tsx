"use client";

import {
  Plus,
  Settings,
  CreditCard,
  Home,
  Sparkles,
  ChevronRight,
  X,
  Menu,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { createStripeCustomerPortalSession } from "@/server/stripe";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ExtendedSession } from "@/lib/types";
import { ConversationItem } from "./conversation-item";
import ThemeToggleDropdownItem from "../theme-toggle-dropdown-item";
import { useSession } from "next-auth/react";
import { useConversations } from "@/lib/store";

export function ChatSidebar() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data } = useSession() as { data: ExtendedSession };
  const params = useParams();
  const conversationSlug = params.slug as string;
  const conversations = useConversations();

  return (
    <>
      <div className="md:hidden">
        {!isMobileMenuOpen && (
          <Button
            onClick={() => setIsMobileMenuOpen(true)}
            className="fixed top-4 left-4 z-50"
          >
            <Menu className="h-6 w-6" />
          </Button>
        )}
      </div>

      <div
        className={`${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } max-md:fixed md:translate-x-0 w-72 border-r z-50 bg-muted md:bg-muted/20 py-4 flex flex-col h-full transition-transform duration-300 ease-in-out`}
        onClick={_e => _e.stopPropagation()}
      >
        <div className="flex justify-between items-center px-4 mb-4 md:mb-10">
          <Link href="/" className="font-goldman font-bold text-4xl">
            Haziq
          </Link>
          {isMobileMenuOpen && (
            <Button
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden"
            >
              <X className="h-6 w-6" />
            </Button>
          )}
        </div>

        <div className="px-4">
          <Button
            onClick={() => {
              router.push("/chat");
              router.refresh();
            }}
            className="w-full mb-4 gap-2 shadow-sm hover:shadow-md transition-all"
            variant="default"
          >
            <Plus className="h-4 w-4" />
            New Conversation
          </Button>
        </div>

        <div className="mb-2 text-sm font-medium text-muted-foreground px-4">
          {conversations.length > 0
            ? "Your conversations"
            : "No conversations yet"}
        </div>

        <ScrollArea className="flex-1 h-[calc(100vh-500px)]">
          <div className="space-y-2 px-2">
            {conversations.map(conversation => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                isSelected={conversationSlug === conversation.id}
                onSelect={() => {
                  if (conversationSlug === conversation.id) return;
                  router.push(`/chat/${conversation.id}`);
                }}
                onMobileMenuClose={() => setIsMobileMenuOpen(false)}
              />
            ))}
          </div>
        </ScrollArea>

        <div className="px-4">
          <div className="mt-4 pt-4 border-t">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <Settings className="h-6 w-6" />
                  <span>Settings</span>
                  <ChevronRight className="h-4 w-4 ms-auto" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuItem asChild>
                  <Link href="/">
                    Home
                    <Home className="h-4 w-4 ms-auto" />
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/pricing">
                    {data?.user?.subscription?.planId === "weekly" ||
                    data?.user?.subscription?.planId === "monthly"
                      ? "Pro"
                      : "Free"}
                    <Sparkles className="h-4 w-4 ms-auto" />
                  </Link>
                </DropdownMenuItem>
                {data?.user?.subscription?.planId !== "free" && (
                  <DropdownMenuItem
                    onClick={async () => {
                      const { url, error } =
                        await createStripeCustomerPortalSession();

                      if (error || !url) {
                        toast.error(
                          error || "Failed to create customer portal session"
                        );
                        return;
                      } else {
                        router.push(url);
                      }
                    }}
                  >
                    Manage Subscription
                    <CreditCard className="h-4 w-4 ms-auto" />
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link href="/settings">
                    Settings
                    <Settings className="h-4 w-4 ms-auto" />
                  </Link>
                </DropdownMenuItem>
                <ThemeToggleDropdownItem />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </>
  );
}
