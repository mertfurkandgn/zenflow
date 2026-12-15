import { inngest } from "@/inngest/client";
import { costRequested } from "@/inngest/functions";
import { createTRPCRouter, protectedProcedure } from "../init";

export const appRouter = createTRPCRouter({
  getPosts: protectedProcedure.query(async () => {
    return { Hello: "world" };
  }),
  taskCreate: protectedProcedure.mutation(async () => {
    await inngest.send(costRequested.create({ comingPrice: 123 }));

    return { message: "Event sent" };
  }),
});

// export type definition of API
export type AppRouter = typeof appRouter;
