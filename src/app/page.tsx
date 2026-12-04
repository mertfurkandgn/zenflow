import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";

export default async function Home() {
  const data = await prisma.post.findMany({});
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {JSON.stringify(data)}
      <Button>ZEN</Button>
    </div>
  );
}
