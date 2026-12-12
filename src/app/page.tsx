import { dehydrate, HydrationBoundary, noop } from "@tanstack/react-query";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { ClientGreeting } from "@/components/client-greetings";
import { Button } from "@/components/ui/button";
import { getQueryClient, trpc } from "@/trpc/server";
export default function Home() {
  
  const queryClient = getQueryClient();
  void queryClient.query(trpc.getPosts.queryOptions()).catch(noop);
  
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Button>ZEN</Button>
      <ErrorBoundary fallback={<p>Something went wrong.</p>}>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <Suspense fallback={<p>Loading...</p>}>
            <ClientGreeting />
          </Suspense>
        </HydrationBoundary>
      </ErrorBoundary>
    </div>
  );
}
