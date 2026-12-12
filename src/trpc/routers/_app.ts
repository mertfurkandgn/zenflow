import prisma from "@/lib/prisma";
import {  createTRPCRouter, protectedProcedure } from "../init";

export const appRouter = createTRPCRouter({
  getPosts: protectedProcedure.query(async () => {
    return {"Hello": "world"}
  }),
});

// export type definition of API
export type AppRouter = typeof appRouter;
