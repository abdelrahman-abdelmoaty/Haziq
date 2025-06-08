"use client";

import {
  Sparkles,
  User,
  FileText,
  Image as ImageIcon,
  Download,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Markdown } from "./markdown";
import { Button } from "@/components/ui/button";
import { type UIMessage } from "ai";
import Image from "next/image";

export function ChatMessage({ message }: { message: UIMessage }) {
  const hasAttachments =
    message.experimental_attachments &&
    message.experimental_attachments.length > 0;

  const handleDownload = (attachment: {
    name?: string;
    url?: string;
    contentType?: string;
  }) => {
    if (!attachment.url) return;

    try {
      // Handle base64 URLs
      if (attachment.url.startsWith("data:")) {
        const link = document.createElement("a");
        link.href = attachment.url;
        link.download = attachment.name || "download";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // Handle regular URLs
        window.open(attachment.url, "_blank");
      }
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const renderAttachment = (
    attachment: { name?: string; url?: string; contentType?: string },
    index: number
  ) => {
    const isImage = attachment.contentType?.startsWith("image/");

    return (
      <div key={index} className="border rounded-lg p-3 bg-background/50">
        <div className="flex items-center gap-2 mb-2">
          {isImage ? (
            <ImageIcon className="h-4 w-4 !text-primary" />
          ) : (
            <FileText className="h-4 w-4 !text-primary" />
          )}
          <span className="text-sm font-medium truncate text-foreground">
            {attachment.name || `Attachment ${index + 1}`}
          </span>
          {attachment.url && (
            <Button
              size="sm"
              variant="ghost"
              className="h-6 w-6 p-0 ml-auto"
              onClick={() => handleDownload(attachment)}
            >
              <Download className="h-3 w-3 !text-primary" />
              <span className="sr-only">Download</span>
            </Button>
          )}
        </div>

        {isImage && attachment.url && (
          <Image
            src={attachment.url}
            alt={attachment.name || "Uploaded image"}
            width={1000}
            height={1000}
            className="max-w-full w-full h-auto rounded-md"
            style={{ maxHeight: "300px" }}
          />
        )}
      </div>
    );
  };

  return (
    <div
      className={cn(
        "flex max-md:flex-col gap-x-4 gap-y-2 text-sm animate-in fade-in",
        message.role === "user" ? "justify-end" : "justify-start"
      )}
    >
      {message.role !== "user" && (
        <div className="h-8 w-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center">
          <Sparkles className="h-4 w-4" />
        </div>
      )}

      {message.role === "user" && (
        <div className="max-md:self-end h-8 w-8 md:order-last bg-secondary text-secondary-foreground rounded-full flex items-center justify-center">
          <User className="h-4 w-4" />
        </div>
      )}
      <div
        className={cn(
          "rounded-lg px-4 py-3 md:max-w-[85%] max-md:w-full",
          message.role === "user"
            ? "bg-primary/10 text-primary-foreground"
            : "bg-muted shadow-sm"
        )}
      >
        {/* Display attachments if present */}
        {hasAttachments && (
          <div className="space-y-2 mb-3">
            {message.experimental_attachments!.map((attachment, index) =>
              renderAttachment(attachment, index)
            )}
          </div>
        )}

        {/* Display message content */}
        {message.content && <Markdown>{message.content}</Markdown>}
      </div>
    </div>
  );
}
