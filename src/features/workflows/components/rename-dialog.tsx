"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { useTRPC } from "@/trpc/client";

type RenameDialogProps = {
  workflow: { id: string; name: string };
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function RenameDialog({
  workflow,
  open,
  onOpenChange,
}: RenameDialogProps) {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const updateWorkflow = useMutation(
    trpc.workflows.updateName.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(trpc.workflows.getMany.queryOptions());
        toast.success("Workflow name has been changed.");
        onOpenChange(false);
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }),
  );

  const handleSubmit = (formData: FormData) => {
    const name = String(formData.get("name")).trim();
    updateWorkflow.mutate({ id: workflow.id, name: name });
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            handleSubmit(new FormData(event.currentTarget));
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>Rename workflow</AlertDialogTitle>
          </AlertDialogHeader>
          <Input
            name="name"
            aria-label="Workflow name"
            defaultValue={workflow.name}
            required
          />
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction type="submit">Save</AlertDialogAction>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
