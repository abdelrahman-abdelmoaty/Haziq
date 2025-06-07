import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="h-full pb-48 flex flex-col items-center justify-center bg-gradient-to-b from-background to-background/80">
      <div className="text-center space-y-6 px-4 sm:px-6 md:px-8">
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight text-foreground">
          Haziq - AI Assistant
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
          Intelligent conversations, document analysis, and AI-powered
          assistance. Experience next-generation AI technology designed to
          understand and help with all your needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" variant="default">
            <Link href="/chat">Get Started</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
