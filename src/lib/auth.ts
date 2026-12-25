import { checkout, polar, portal } from "@polar-sh/better-auth";
import { createPolar, createPolarCore } from "@polar-sh/sdk/2026-10";
import * as Sentry from "@sentry/nextjs";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { isAPIError } from "better-auth/api";
import { env } from "@/env";
import prisma from "./prisma";

export const polarClient = createPolarCore({
  accessToken: env.POLAR_ACCESS_TOKEN,
  // Use 'sandbox' if you're using the Polar Sandbox environment
  // Remember that access tokens, products, etc. are completely separated between environments.
  // Access tokens obtained in Production are for instance not usable in the Sandbox environment.
  environment: "sandbox",
});

export const polarApi = createPolar({
  accessToken: env.POLAR_ACCESS_TOKEN,
  environment: "sandbox",
});

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },
  plugins: [
    polar({
      client: polarClient,
      createCustomerOnSignUp: true,
      use: [
        checkout({
          products: [
            {
              productId: "c8886538-0bdc-43d7-9ee2-06916b086dc5", // ID of Product from Polar Dashboard
              slug: "pro", // Custom slug used in the checkout URL, e.g. /checkout/pro
            },
          ],
          successUrl: "/workflows?checkout_id={CHECKOUT_ID}",
          authenticatedUsersOnly: true,
        }),
        portal(),
      ],
    }),
  ],
  onAPIError: {
    onError: (error) => {
      if (isAPIError(error) && error.statusCode < 500) {
        return;
      }
      Sentry.captureException(error);
      console.error(error);
    },
  },
});
