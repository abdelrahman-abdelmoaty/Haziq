"use client";

import { useRouter } from "next/navigation";

const ErrorPage = ({ error }: { error: string }) => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <h1 className="text-4xl font-bold text-foreground mb-4">
        Oops! Something went wrong
      </h1>
      <p className="text-lg text-muted-foreground mb-8">{error}</p>
      <button
        onClick={() => router.push("/")}
        className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
      >
        Return to Home
      </button>
    </div>
  );
};

export default ErrorPage;
