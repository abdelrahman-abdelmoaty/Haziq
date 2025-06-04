import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function ComingSoonPage() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="max-w-2xl text-center">
        <Card className="p-8 bg-accent/5 border-accent">
          <CardHeader>
            <CardTitle className="text-6xl font-goldman text-primary mb-4">Something Special is Coming</CardTitle>
            <CardDescription className="text-2xl font-inter text-muted-foreground">
              We&apos;re crafting something amazing for you
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mt-8 space-y-4">
              <p className="text-lg text-muted-foreground">
                Our team is working hard to bring you an exceptional experience. Stay tuned for something that will
                revolutionize the way you interact.
              </p>
              <div className="flex items-center justify-center mt-8">
                <div className="animate-pulse flex space-x-4">
                  <div className="h-3 w-3 bg-primary rounded-full"></div>
                  <div className="h-3 w-3 bg-primary rounded-full"></div>
                  <div className="h-3 w-3 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
