import { betterAuth } from "better-auth";
import { localDb } from "./local-db";

export const auth = betterAuth({
  appName: "InfoDengue local",
  database: localDb(),
  emailAndPassword: { enabled: true, disableSignUp: true },
  rateLimit: { enabled: true },
  session: { expiresIn: 60 * 60 * 8 },
});
