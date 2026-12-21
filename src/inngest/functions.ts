import { deepSeek } from "@ai-sdk/deepseek";
import { generateText } from "ai";
import { eventType } from "inngest";
import z from "zod";
import { inngest } from "./client";
export const executeRequest = eventType("app/executed.task", {
  schema: z.object({ id: z.string() }),
});

export const execute = inngest.createFunction(
  { id: "execute-task", triggers: executeRequest },
  async ({ step }) => {
    const deepseeekQuery = await step.run("deepseek-query", async () => {
      const { text } = await generateText({
        model: deepSeek("deepseek-v4-flash"),
        prompt:
          "What is the purpose of the life ? Explain that short and clear. ",
      });
      return text;
    });

    return deepseeekQuery;
  },
);
