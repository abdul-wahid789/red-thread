import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

import type { AuthJwtPayload, UserRole } from "./auth.types";

const authBaseUrl = (
  process.env.BETTER_AUTH_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

const mongoUri =
  process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/redthread";

const globalForMongo = globalThis as unknown as {
  mongoClient?: MongoClient;
};

const mongoClient = globalForMongo.mongoClient ?? new MongoClient(mongoUri);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = mongoClient;
}

const db = mongoClient.db();

function toUserRole(value: unknown): UserRole {
  return value === "admin" ? "admin" : "user";
}

export const auth = betterAuth({
  baseURL: authBaseUrl,
  secret:
    process.env.BETTER_AUTH_SECRET ??
    "red-thread-development-secret-change-me",
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    // Sign-up returns to /sign-in before a session is created.
    autoSignIn: false,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    },
  },
  user: {
    additionalFields: {
      // Always "user" on creation; clients can never submit a role.
      role: {
        type: "string",
        required: true,
        defaultValue: "user",
        input: false,
      },
    },
  },
  plugins: [
    jwt({
      jwt: {
        issuer: authBaseUrl,
        audience: authBaseUrl,
        expirationTime: "7d",
        definePayload: ({ user }): AuthJwtPayload => ({
          id: user.id,
          email: user.email,
          role: toUserRole(user.role),
        }),
      },
    }),
    nextCookies(),
  ],
});
