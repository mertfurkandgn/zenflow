"use client";

import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useTRPC } from "@/trpc/client";

export default function TaskCreate() {
  const trpc = useTRPC();
  const create = useMutation(trpc.taskCreate.mutationOptions());

  return (
    <Button
      onClick={() => {
        create.mutate();
      }}
      disabled={create.isPending}
    >
      CREATE
    </Button>
  );
}
