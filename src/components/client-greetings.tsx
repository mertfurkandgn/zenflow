'use client';

// <-- hooks can only be used in client components
import { useQuery } from '@tanstack/react-query';
import { useTRPC } from '../trpc/client';

export function ClientGreeting() {
  const trpc = useTRPC();
  const greetingQuery = useQuery(trpc.getPosts.queryOptions());

  switch (greetingQuery.status) {
    case 'pending':
      return <div>Loading...</div>;
    case 'error':
      return <div>Error: {greetingQuery.error.message}</div>;
    case 'success':
      return <div>{JSON.stringify(greetingQuery.data)}</div>;
  }
}