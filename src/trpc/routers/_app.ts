import { inngest } from "@/inngest/client";
import { executeRequest } from "@/inngest/functions";
import {
  createTRPCRouter,
  premiumProcedure,
  protectedProcedure,
} from "../init";

export const appRouter = createTRPCRouter({
  getPosts: protectedProcedure.query(async () => {
    return { Hello: "world" };
  }),
  taskCreate: premiumProcedure.mutation(async () => {
    await inngest.send(executeRequest.create({ id: "123" }));

    return { message: "Event sent" };
  }),
});

// export type definition of API
export type AppRouter = typeof appRouter;
