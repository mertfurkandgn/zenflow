import prisma from "@/lib/prisma";
import { baseProcedure, createTRPCRouter } from "../init";

export const appRouter = createTRPCRouter({
  getPosts: baseProcedure.query(async () => {
    return {"Hello": "selam"}
  }),
});

// export type definition of API
export type AppRouter = typeof appRouter;
