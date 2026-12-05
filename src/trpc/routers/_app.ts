
import { baseProcedure, createTRPCRouter } from "../init";
import prisma from "@/lib/prisma";

export const appRouter = createTRPCRouter({
  getPosts : baseProcedure.query(()=>{
    return prisma.post.findMany();
  })
});

// export type definition of API
export type AppRouter = typeof appRouter;
