import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { client, db } from "../../config/db.ts";

const authSecret = process.env.BETTER_AUTH_SECRET;
const authBaseURL = process.env.BETTER_AUTH_URL;

if (!authSecret) {
  throw new Error("Missing required environment variable: BETTER_AUTH_SECRET");
}

if (!authBaseURL) {
  throw new Error("Missing required environment variable: BETTER_AUTH_URL");
}

export const auth = betterAuth({
  appName: "Railway Express Tickets",
  baseURL: authBaseURL,
  secret: authSecret,
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    requireEmailVerification: false,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
  user: {
    additionalFields: {
      role: {
        type: ["PASSENGER", "OPERATOR", "ADMIN"],
        required: false,
        defaultValue: "PASSENGER",
        input: false,
      },
    },
  },
});
