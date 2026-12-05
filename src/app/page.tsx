import { ClientGreeting } from "@/components/client-greetings";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

export default async function Home() {
  const queryClient = getQueryClient();
  const dataTRPC = await queryClient.query(trpc.getPosts.queryOptions());

  const data = await prisma.post.findMany();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {"DATA" + JSON.stringify(data)} <br />
      {"DATATRPC" + JSON.stringify(dataTRPC)}
      <Button>ZEN</Button>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ClientGreeting></ClientGreeting>
      </HydrationBoundary>
    </div>
  );
}
