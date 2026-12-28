"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PlusIcon, WorkflowIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useTRPC } from "@/trpc/client";
import WorkflowItem from "./workflow-item";

export default function WorkflowsList() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const { data: workflows = [], isPending } = useQuery(
    trpc.workflows.getMany.queryOptions(),
  );

  const createWorkflow = useMutation(
    trpc.workflows.create.mutationOptions({
      onSuccess: (data) => {
        toast.info(data.name + " is created!");
        queryClient.invalidateQueries(trpc.workflows.getMany.queryOptions());
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Workflows</h1>
          <p className="text-muted-foreground">
            Create and manage your workflows.
          </p>
        </div>
        <Button
          onClick={() => {
            createWorkflow.mutate({ name: "Untitled workflow" });
          }}
        >
          <PlusIcon />
          New workflow
        </Button>
      </div>

      {isPending ? (
        <div className="space-y-2">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      ) : workflows.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed p-12 text-center">
          <WorkflowIcon className="size-8 text-muted-foreground" />
          <p className="font-medium">No workflows yet</p>
          <p className="text-sm text-muted-foreground">
            Create your first workflow to get started.
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {workflows.map((workflow) => (
            <WorkflowItem key={workflow.id} workflow={workflow} />
          ))}
        </ul>
      )}
    </div>
  );
}
