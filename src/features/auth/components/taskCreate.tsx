"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import UpgradeDialog from "@/features/payment/components/upgrade-dialog";
import { useTRPC } from "@/trpc/client";

export default function TaskCreate() {
  const [upgradeDialog, setUpgradeDialog] = useState(false);
  const trpc = useTRPC();

  const create = useMutation(
    trpc.taskCreate.mutationOptions({
      onSuccess: () => {
        toast.info("Request has been sent.");
      },
      onError: (error) => {
        if (error.data?.code === "FORBIDDEN") {
          setUpgradeDialog(true);
        } else {
          toast.error(error.message);
        }
      },
    }),
  );

  return (
    <>
      <Button
        onClick={() => {
          create.mutate();
        }}
        disabled={create.isPending}
      >
        CREATE
      </Button>
      <UpgradeDialog open={upgradeDialog} onOpenChange={setUpgradeDialog} />
    </>
  );
}
