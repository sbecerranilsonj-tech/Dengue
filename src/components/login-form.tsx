"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    const result = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password"))
    });
    setPending(false);
    if (result.error) { setError("No se pudo iniciar sesión. Revisa el correo y la contraseña."); return; }
    router.push("/monitoreo");
    router.refresh();
  }
  return <form className="login-fields" onSubmit={login}><label>Correo del personal<input name="email" type="email" required autoComplete="username" /></label><label>Contraseña<input name="password" type="password" required autoComplete="current-password" /></label>{error && <p role="alert">{error}</p>}<button className="button primary demo-entry" disabled={pending}>{pending ? "Ingresando…" : "Ingresar al monitoreo"}</button></form>;
}
