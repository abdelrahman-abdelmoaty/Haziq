"use client";

import { useRef, useEffect, RefObject } from "react";
import { Send, ImagePlus, Paperclip, X, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function ChatInputForm({
  input,
  handleInputChange,
  handleSubmit,
  isSubmitting,
  files,
  fileInputRef,
  setFiles,
}: {
  input: string;
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (
    event: React.FormEvent<HTMLFormElement>,
    options?: { experimental_attachments?: FileList }
  ) => void;
  isSubmitting: boolean;
  files: FileList | undefined;
  fileInputRef: RefObject<HTMLInputElement | null>;
  setFiles: (files: FileList | undefined) => void;
  stop: () => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "inherit";
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollHeight, 200)}px`;
    }
  }, [input]);

  // const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     // Handle the image file here
  //     // You can add logic to upload the image and get a URL
  //     console.log("Image selected:", file);
  //   }
  // };

  const removeFile = (indexToRemove: number) => {
    if (files) {
      const dt = new DataTransfer();
      for (let i = 0; i < files.length; i++) {
        if (i !== indexToRemove) {
          dt.items.add(files[i]);
        }
      }
      setFiles(dt.files.length > 0 ? dt.files : undefined);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <form
      ref={formRef}
      onSubmit={event => {
        handleSubmit(event, {
          experimental_attachments: files,
        });

        setFiles(undefined);

        if (fileInputRef && fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }}
      className="flex w-full flex-col gap-2 max-w-4xl mx-auto"
    >
      {/* File preview area */}
      {files && files.length > 0 && (
        <div className="flex flex-wrap gap-2 p-2 bg-muted rounded-lg">
          {Array.from(files).map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-secondary rounded-md px-3 py-2 text-sm"
            >
              {file.type.startsWith("image/") ? (
                <ImagePlus className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Paperclip className="h-4 w-4 text-muted-foreground" />
              )}
              <span className="truncate max-w-32">{file.name}</span>
              <span className="text-xs text-muted-foreground">
                ({formatFileSize(file.size)})
              </span>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => removeFile(index)}
              >
                <X className="h-3 w-3" />
                <span className="sr-only">Remove file</span>
              </Button>
            </div>
          ))}
        </div>
      )}

      <div className="relative w-full max-w-4xl">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={handleInputChange}
          placeholder="Type your message..."
          className="min-h-[80px] pr-24 resize-none focus-visible:ring-1 focus-visible:ring-offset-0 border-muted"
          disabled={isSubmitting}
          onKeyDown={e => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (input.trim()) {
                handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>, {
                  experimental_attachments: files,
                });

                setFiles(undefined);

                if (fileInputRef && fileInputRef.current) {
                  fileInputRef.current.value = "";
                }
              }
            }
          }}
        />
        <div className="absolute bottom-2 right-2 flex items-center gap-2">
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls"
            multiple
            className="hidden"
            onChange={event => {
              if (event.target.files) {
                setFiles(event.target.files);
              }
            }}
          />

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  size="icon"
                  variant="outline"
                  className="h-8 w-8"
                  onClick={() => fileInputRef?.current?.click()}
                  disabled={isSubmitting}
                >
                  <Paperclip className="h-4 w-4" />
                  <span className="sr-only">Upload files</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Upload files and images</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                {isSubmitting ? (
                  <Button
                    type="button"
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8"
                    onClick={stop}
                  >
                    <Square className="h-4 w-4" />
                    <span className="sr-only">Stop</span>
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim()}
                    className="h-8 w-8"
                  >
                    <Send className="h-4 w-4" />
                    <span className="sr-only">Send</span>
                  </Button>
                )}
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {isSubmitting ? "Stop generating" : "Send message (Enter)"}
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </form>
  );
}
