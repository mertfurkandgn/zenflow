import "server-only";

import * as z from "zod";

const envSchema = z.object({
  DATABASE_URL: z.url(),
  NODE_ENV: z
    .enum(["production", "development", "test"])
    .default("development"),
  BETTER_AUTH_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32),
  GITHUB_CLIENT_ID: z.string().min(1),
  GITHUB_CLIENT_SECRET: z.string().min(1),
  DEEPSEEK_API_KEY: z.string().min(1),
  POLAR_ACCESS_TOKEN: z.string().min(1),
});
const parsedData = envSchema.safeParse(process.env);
if (!parsedData.success) {
  console.error(z.prettifyError(parsedData.error));
  throw new Error(`Invalid environment variables`);
}
export const env = parsedData.data;
