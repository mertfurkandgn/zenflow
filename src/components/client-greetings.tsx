"use client";

// <-- hooks can only be used in client components
import { useSuspenseQuery } from "@tanstack/react-query";
import { useTRPC } from "../trpc/client";

export function ClientGreeting() {
  const trpc = useTRPC();
  const greetingQuery = useSuspenseQuery(trpc.getPosts.queryOptions());

  return <div>{JSON.stringify(greetingQuery.data)}</div>;
}
