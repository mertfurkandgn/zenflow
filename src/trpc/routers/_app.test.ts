import { TRPCError } from "@trpc/server";
import { describe, expect, test, vi } from "vitest";
import { createCallerFactory } from "../init";
import { appRouter } from "./_app";

// Swap the real auth for a fake one: getSession always says "no session".
vi.mock("@/lib/auth", () => ({
  auth: { api: { getSession: vi.fn(async () => null) } },
}));

// These tests never reach the database.
vi.mock("@/lib/prisma", () => ({ default: {} }));

// headers() only works inside a real Next request, so give it an empty one.
vi.mock("next/headers", () => ({
  headers: async () => new Headers(),
}));

describe("protectedProcedure", () => {
  test("throws UNAUTHORIZED without a session", async () => {
    const createCaller = createCallerFactory(appRouter);
    const caller = createCaller({ userId: "test" });

    await expect(caller.getPosts()).rejects.toMatchObject({
      code: "UNAUTHORIZED",
    });
    await expect(caller.getPosts()).rejects.toBeInstanceOf(TRPCError);
  });
});
