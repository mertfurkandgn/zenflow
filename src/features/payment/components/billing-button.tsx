"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function BillingButton() {
  const { data, isPending } = useQuery({
    queryKey: ["billing"],
    queryFn: async () => {
      const { data, error } = await authClient.customer.state();
      if (error) throw error;
      return data;
    },
  });

  if (isPending || !data) return null;

  const isPro = data.active_subscriptions.length > 0;

  return isPro ? (
    <Button onClick={() => authClient.customer.portal()}>Billing</Button>
  ) : (
    <Button onClick={() => authClient.checkout({ slug: "pro" })}>
      Upgrade to Pro
    </Button>
  );
}
