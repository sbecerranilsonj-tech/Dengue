import { auth } from "./auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function requireMonitor() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/acceso-monitoreo");
  return session;
}
