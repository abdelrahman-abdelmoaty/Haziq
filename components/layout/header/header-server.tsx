import { auth } from "@/app/(app)/(auth)/auth";
import { HeaderClient } from "./header-client";
import { ExtendedSession } from "@/lib/types";

export async function HeaderServer() {
  const session = (await auth()) as ExtendedSession | null;

  return <HeaderClient session={session} />;
}
