"use client";

import { useState } from "react";
import { format } from "date-fns";
import { MessageSquare, Trash2, MoreVertical } from "lucide-react";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Conversation } from "@/lib/types";
import { deleteConversationAction } from "@/app/(chat)/actions";
import { useConversations, useConversationStore } from "@/lib/store";

interface ConversationItemProps {
  conversation: Conversation;
  isSelected: boolean;
  onSelect: () => void;
  onMobileMenuClose: () => void;
}

export function ConversationItem({
  conversation,
  isSelected,
  onSelect,
  onMobileMenuClose,
}: ConversationItemProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const params = useParams();
  const conversationSlug = params.slug as string;
  const conversations = useConversations();
  const setConversations = useConversationStore(
    state => state.setConversations
  );

  // Format timestamp for display
  const formatTimestamp = (date: Date) => {
    try {
      return format(new Date(date), "MMM d, h:mm a");
    } catch {
      return "Recent"; // Fallback if date is invalid
    }
  };

  // Generate chat name
  const getChatName = (chat: Conversation) => {
    return chat.name || "New Chat";
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsDeleting(true);
    try {
      const result = await deleteConversationAction(conversation.id);

      if (result?.error) {
        toast.error(result.error);
      } else {
        toast.success("Conversation deleted successfully");
        if (conversationSlug === conversation.id) {
          router.push("/chat");
        } else {
          setConversations(conversations.filter(c => c.id !== conversation.id));
        }
      }
    } catch (error) {
      console.error("Failed to delete conversation:", error);
      toast.error("Failed to delete conversation");
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleSelectClick = () => {
    onSelect();
    onMobileMenuClose();
  };

  return (
    <div className="relative group">
      <div
        className={cn(
          "cursor-pointer w-full py-3 px-3 h-auto items-start justify-start whitespace-normal",
          "flex flex-col gap-1 text-left relative",
          isSelected ? "bg-secondary/80 shadow-sm" : "hover:bg-secondary/40"
        )}
        onClick={handleSelectClick}
      >
        <div className="flex w-full justify-between items-start">
          <div className="flex flex-1 min-w-0">
            <MessageSquare className="h-4 w-4 mr-2 flex-shrink-0 opacity-70" />
            <div className="font-medium line-clamp-2 -mt-1 flex-1">
              {getChatName(conversation)}
            </div>
          </div>

          <AlertDialog
            open={showDeleteDialog}
            onOpenChange={setShowDeleteDialog}
          >
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild onClick={handleMenuClick}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 md:opacity-0 group-hover:opacity-100 transition-opacity ml-2 flex-shrink-0"
                >
                  <MoreVertical className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                  className="text-destructive cursor-pointer"
                  onClick={e => {
                    e.stopPropagation();
                    setShowDeleteDialog(true);
                  }}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete conversation
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Conversation</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete this conversation? This action
                  cannot be undone. All messages in this conversation will be
                  permanently deleted.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <div className="text-xs text-muted-foreground w-full text-right">
          {formatTimestamp(conversation.updatedAt || conversation.createdAt)}
        </div>
      </div>
    </div>
  );
}
