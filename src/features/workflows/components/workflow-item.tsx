"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PencilIcon, Trash2Icon, WorkflowIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useTRPC } from "@/trpc/client";
import RenameDialog from "./rename-dialog";

type WorkflowItemProps = {
  workflow: { id: string; name: string };
};

export default function WorkflowItem({ workflow }: WorkflowItemProps) {
  const [renameOpen, setRenameOpen] = useState(false);
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const deleteWorkflow = useMutation(
    trpc.workflows.remove.mutationOptions({
      onSuccess: () => {
        toast.success("Workflow has been deleted!");
        queryClient.invalidateQueries(trpc.workflows.getMany.queryOptions());
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }),
  );

  return (
    <li className="flex h-14 items-center gap-2 rounded-lg border pr-2 hover:bg-muted">
      <Link
        href={`/workflows/${workflow.id}`}
        className="flex h-full min-w-0 flex-1 items-center gap-3 pl-4"
      >
        <WorkflowIcon className="size-4 shrink-0 text-muted-foreground" />
        <span className="truncate font-medium">{workflow.name}</span>
      </Link>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Rename ${workflow.name}`}
        onClick={() => setRenameOpen(true)}
      >
        <PencilIcon />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        disabled={deleteWorkflow.isPending}
        aria-label={`Delete ${workflow.name}`}
        onClick={() => {
          deleteWorkflow.mutate({ id: workflow.id });
        }}
      >
        <Trash2Icon />
      </Button>
      <RenameDialog
        workflow={workflow}
        open={renameOpen}
        onOpenChange={setRenameOpen}
      />
    </li>
  );
}
