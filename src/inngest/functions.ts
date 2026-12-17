import { eventType } from "inngest";
import z from "zod";
import { inngest } from "./client";

export const costRequested = eventType("app/calculated.task", {
  schema: z.object({ comingPrice: z.number() }),
});

export const calculateCost = inngest.createFunction(
  { id: "calculate-task", triggers: costRequested },
  async ({ event, step }) => {
    const price = await step.run("calculate-price", async () => {
      const { comingPrice } = event.data;
      const subtotal: number = comingPrice * 2;

      const extraCost = setInterval((subtotal: number) => {
        subtotal + 1;
      }, 1000);

      setTimeout(() => {
        clearInterval(extraCost);
      }, 10000);

      return { subtotal };
    });

    const totalPrice = await step.run("add-tax", async () => {
      const tax = 2;
      const fee = 5;
      const totalAdd = tax + fee;
      const totalCost = price.subtotal + (price.subtotal * totalAdd) / 100;
      return { totalCost };
    });
    return { totalPrice };
  },
);
