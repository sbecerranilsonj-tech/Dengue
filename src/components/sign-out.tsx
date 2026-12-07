"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
export function SignOut() {
  const router = useRouter();
  return <button className="button secondary" type="button" onClick={async () => {
    await authClient.signOut();
    router.push("/acceso-monitoreo");
    router.refresh();
  }}>Cerrar sesión</button>;
}
