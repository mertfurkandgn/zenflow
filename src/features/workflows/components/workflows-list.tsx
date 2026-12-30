"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PlusIcon, SearchIcon, WorkflowIcon } from "lucide-react";
import { parseAsInteger, parseAsString, useQueryState } from "nuqs";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import UpgradeDialog from "@/features/payment/components/upgrade-dialog";
import { useDebounce } from "@/hooks/use-debounce";
import { useTRPC } from "@/trpc/client";
import WorkflowItem from "./workflow-item";
export default function WorkflowsList() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [search, setSearch] = useQueryState(
    "search",
    parseAsString.withDefault(""),
  );
  const [pro, setPro] = useState(false);

  const debouncedSearch = useDebounce(search);

  const { data, isPending } = useQuery(
    trpc.workflows.getMany.queryOptions({ page, search: debouncedSearch }),
  );
  const workflows = data?.items ?? [];
  const totalPages = data?.totalPages || 1;
  const createWorkflow = useMutation(
    trpc.workflows.create.mutationOptions({
      onSuccess: (data) => {
        toast.info(data.name + " is created!");
        queryClient.invalidateQueries(trpc.workflows.getMany.queryFilter());
      },
      onError: (error) => {
        if (error.data?.code === "FORBIDDEN") {
          setPro(true);
        } else {
          toast.error(error.message);
        }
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

      <div className="relative max-w-sm">
        <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          className="pl-8"
          placeholder="Search workflows"
          aria-label="Search workflows"
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {isPending ? (
        <div className="space-y-2">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      ) : workflows.length === 0 && debouncedSearch ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed p-12 text-center">
          <WorkflowIcon className="size-8 text-muted-foreground" />
          <p className="font-medium">No results found</p>
          <p className="text-sm text-muted-foreground">
            Try a different search.
          </p>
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

      <div className="flex items-center justify-end gap-3">
        <Button
          variant="outline"
          disabled={page <= 1}
          onClick={() => {
            setPage(page - 1);
          }}
        >
          Previous
        </Button>
        <span className="text-sm text-muted-foreground">
          Page {page} / {totalPages}
        </span>
        <Button
          variant="outline"
          disabled={page >= totalPages}
          onClick={() => {
            setPage(page + 1);
          }}
        >
          Next
        </Button>
        <UpgradeDialog open={pro} onOpenChange={setPro} />
      </div>
    </div>
  );
}
