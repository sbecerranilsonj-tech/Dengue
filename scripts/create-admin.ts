import { betterAuth } from "better-auth";
import Database from "better-sqlite3";

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
if (!email || !password || password.length < 14) throw new Error("Introduce correo y una contraseña nueva de al menos 14 caracteres en la tarjeta privada.");
async function main() {
  const db = new Database("data/infodengue.sqlite");
  try {
    const existing = db.prepare("SELECT count(*) AS total FROM user").get() as { total: number };
    if (existing.total > 0) throw new Error("Ya existe una cuenta. No se creará otra cuenta inicial.");
    const setupAuth = betterAuth({ database: db, emailAndPassword: { enabled: true } });
    await setupAuth.api.signUpEmail({ body: { email: email!, password: password!, name: "Personal de Salud" } });
    console.log("Cuenta inicial creada. No se mostró la contraseña.");
  } finally {
    db.close();
  }
}
main().catch(error => { console.error(error instanceof Error ? error.message : "Error al crear la cuenta."); process.exitCode = 1; });
