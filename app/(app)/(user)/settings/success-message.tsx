"use client";

import { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";

interface SuccessMessageProps {
  provider: string;
}

export function SuccessMessage({ provider }: SuccessMessageProps) {
  useEffect(() => {
    if (provider === "google" || provider === "github") {
      toast.success(`Successfully linked your ${provider} account!`);

      // Remove the query parameter from the URL after showing the message
      const url = new URL(window.location.href);
      url.searchParams.delete("linked");
      window.history.replaceState({}, "", url.toString());
    }
  }, [provider]);

  if (provider !== "google" && provider !== "github") {
    return null;
  }

  return (
    <Alert className="border-green-200 bg-green-50 text-green-800">
      <CheckCircle className="h-4 w-4" />
      <AlertDescription>
        Successfully linked your {provider} account! You can now sign in using{" "}
        {provider}.
      </AlertDescription>
    </Alert>
  );
}
