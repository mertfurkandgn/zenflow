import prisma from "@/lib/prisma";
import { baseProcedure, createTRPCRouter } from "../init";

export const appRouter = createTRPCRouter({
  getPosts: baseProcedure.query(async () => {
    return prisma.post.findMany();
  }),
});

// export type definition of API
export type AppRouter = typeof appRouter;
