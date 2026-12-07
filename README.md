# InfoDengue — reconstrucción local

Proyecto independiente basado en la web pública como referencia visual. No incluye expedientes del sitio original.

## Preparación

Requiere Node.js 22 o superior.

```bash
npm install
npm run db:init
npm run auth:migrate
npm run dev
```

Abre `http://localhost:3000`. Crea una `.env.local` con `BETTER_AUTH_URL=http://localhost:3000` y `BETTER_AUTH_SECRET` de al menos 32 caracteres aleatorios; `.env.local` y `data/` están ignorados por Git.

Para crear la primera cuenta del personal, usa `npm run admin:create` **solo con** `ADMIN_EMAIL` y `ADMIN_PASSWORD` (mínimo 14 caracteres) en variables de entorno; no las coloques en `.env.local` ni reutilices la contraseña del sitio original. El script solo admite la primera cuenta. La interfaz pide correo electrónico, no el nombre de usuario del sistema antiguo.

Los reportes públicos de `/consejos` se guardan en `data/infodengue.sqlite` y solo un usuario autenticado puede revisarlos en `/monitoreo/reportes`. `/evaluacion` reproduce localmente el algoritmo **de respaldo publicado** en el JavaScript del sitio de referencia: muestra orientación, sin guardar ni enviar nombres o respuestas. No se ha comprobado que el algoritmo privado de `/api/evaluar.php` coincida con ese respaldo; las evaluaciones del panel siguen siendo ejemplos ficticios.

**No desplegar este proyecto en Vercel con SQLite:** su disco no ofrece persistencia durable. Antes de publicar se necesita base externa, revisión de seguridad y de datos personales, y revisión clínica del test. Los recursos gráficos públicos usados como referencia deben tener autorización de reutilización para el despliegue.
