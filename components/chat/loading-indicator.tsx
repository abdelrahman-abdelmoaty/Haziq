"use client";

import { Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingIndicator() {
  return (
    <div className="flex items-center gap-4">
      <div className="h-8 w-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="bg-muted p-4 rounded-lg shadow-sm flex flex-col gap-2">
        <Skeleton className="h-2 w-40 animate-pulse" />
        <Skeleton className="h-2 w-32 animate-pulse" />
      </div>
    </div>
  );
}
