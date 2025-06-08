"use client";

import Link from "next/link";
import {
  LogIn,
  UserPlus,
  Settings,
  LogOut,
  Sparkles,
  CreditCard,
  MessageSquare,
  Menu,
} from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import ThemeToggleDropdownItem from "@/components/theme-toggle-dropdown-item";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut } from "@/app/(app)/(auth)/actions";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { ExtendedSession } from "@/lib/types";
import { createStripeCustomerPortalSession } from "@/server/stripe";
import { toast } from "sonner";

export function HeaderClient({ session }: { session: ExtendedSession | null }) {
  const pathname = usePathname();
  const { push } = useRouter();

  return (
    <header className="bg-background sticky top-0 z-50 w-full border-b">
      <div className="container flex h-18 justify-between items-center mx-auto">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="font-bold text-4xl">
            Haziq
          </Link>
          <nav className="hidden md:flex items-center gap-4">
            <Button
              asChild
              variant="ghost"
              className={cn({
                "bg-accent  text-accent-foreground": pathname === "/chat",
              })}
            >
              <Link href="/chat">Chat</Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              className={cn({
                "bg-accent  text-accent-foreground": pathname === "/pricing",
              })}
            >
              <Link href="/pricing">Pricing</Link>
            </Button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            {session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-4 w-4" />
                  </Button>
                  {/* <Avatar className="h-8 w-8 hover:scale-105 transition-all duration-300 cursor-pointer">
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar> */}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/pricing">
                      {session?.user?.subscription?.planId === "weekly" ||
                      session?.user?.subscription?.planId === "monthly"
                        ? "Pro"
                        : "Free"}
                      <Sparkles className="h-4 w-4 ms-auto" />
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/usage">
                      Usage
                      <MessageSquare className="h-4 w-4 ms-auto" />
                    </Link>
                  </DropdownMenuItem>
                  {session?.user?.subscription?.planId !== "free" && (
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
                          push(url);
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
                  <DropdownMenuItem onClick={signOut}>
                    Sign Out
                    <LogOut className="h-4 w-4 ms-auto" />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <ThemeToggle />

                <Button asChild variant="outline">
                  <Link href="/sign-in">
                    Sign In
                    <LogIn className="h-4 w-4 ml-2 max-md:hidden" />
                  </Link>
                </Button>
                <Button asChild variant="default">
                  <Link href="/sign-up">
                    Sign Up
                    <UserPlus className="h-4 w-4 ml-2 max-md:hidden" />
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
