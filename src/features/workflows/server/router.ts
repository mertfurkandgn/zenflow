import { TRPCError } from "@trpc/server";
import z from "zod";
import prisma from "@/lib/prisma";
import {
  createTRPCRouter,
  premiumProcedure,
  protectedProcedure,
} from "@/trpc/init";

const PAGE_SIZE = 10;
export const workflowsRouter = createTRPCRouter({
  getMany: protectedProcedure
    .input(
      z.object({
        search: z.string().default(""),
        page: z.number().int().min(1).default(1),
      }),
    )
    .query(async ({ ctx, input }) => {
      const items = await prisma.workflow.findMany({
        where: {
          userId: ctx.session.user.id,
          name: { contains: input.search, mode: "insensitive" },
        },
        skip: (input.page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
        orderBy: {
          createdAt: "desc",
        },
      });
      const total = await prisma.workflow.count({
        where: {
          userId: ctx.session.user.id,
          name: { contains: input.search, mode: "insensitive" },
        },
      });
      const totalPages = Math.ceil(total / PAGE_SIZE);

      return { items, totalPages };
    }),
  create: premiumProcedure
    .input(z.object({ name: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      return await prisma.workflow.create({
        data: {
          name: input.name,
          userId: ctx.session.user.id,
        },
      });
    }),
  getOne: protectedProcedure
    .input(z.object({ id: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      const workflow = await prisma.workflow.findUnique({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
      });
      if (!workflow) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Workflow not found",
        });
      }
      return workflow;
    }),
  updateName: protectedProcedure
    .input(z.object({ id: z.string().min(1), name: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const { count } = await prisma.workflow.updateMany({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
        data: {
          name: input.name,
        },
      });
      if (count <= 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Workflow not found",
        });
      }
      return count;
    }),
  remove: protectedProcedure
    .input(z.object({ id: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const { count } = await prisma.workflow.deleteMany({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
      });
      if (count <= 0) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Workflow not found",
        });
      }
      return count;
    }),
});
