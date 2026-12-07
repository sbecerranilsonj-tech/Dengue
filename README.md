# InfoDengue — reconstrucción local

Proyecto independiente basado en la web pública como referencia visual. No incluye expedientes del sitio original.

## Preparación

Requiere Node.js 22 o superior.

### Docker Desktop (sin dejar una terminal abierta)

Con Docker Desktop abierto y `.env.local` configurado como se indica abajo, ejecuta `docker compose up -d --build` **una vez** en la carpeta del proyecto. Después visita `http://localhost:3000`; el contenedor se reiniciará cuando arranque Docker Desktop. Para detenerlo: `docker compose down`. Para ver errores: `docker compose logs web`. No uses `npm run dev` al mismo tiempo: ambos intentan ocupar el puerto 3000 y abrir la misma base de datos.

El contenedor prepara las tablas al iniciarse y conserva SQLite en la carpeta local `data/` mediante un volumen. La cuenta inicial se crea aparte según las instrucciones de más abajo. Docker Desktop tiene que permanecer abierto y configurado para arrancar con Windows; Docker no publica la web en Internet.

### Desarrollo sin Docker

```bash
npm install
npm run db:init
npm run auth:migrate
npm run dev
```

Abre `http://localhost:3000`. Crea una `.env.local` con `BETTER_AUTH_URL=http://localhost:3000` y `BETTER_AUTH_SECRET` de al menos 32 caracteres aleatorios; `.env.local` y `data/` están ignorados por Git.

Para crear la primera cuenta del personal, facilita `ADMIN_EMAIL` y `ADMIN_PASSWORD` (mínimo 14 caracteres) mediante una tarjeta privada para ejecutar el script dentro del contenedor, o usa `npm run admin:create` sin Docker con esas variables de entorno. No las coloques en `.env.local` ni reutilices la contraseña del sitio original. El script solo admite la primera cuenta. La interfaz pide correo electrónico, no el nombre de usuario del sistema antiguo.

Los reportes públicos de `/consejos` se guardan en `data/infodengue.sqlite` y solo un usuario autenticado puede revisarlos en `/monitoreo/reportes`. `/evaluacion` reproduce localmente el algoritmo **de respaldo publicado** en el JavaScript del sitio de referencia: muestra orientación, sin guardar ni enviar nombres o respuestas. No se ha comprobado que el algoritmo privado de `/api/evaluar.php` coincida con ese respaldo; las evaluaciones del panel siguen siendo ejemplos ficticios.

**No desplegar este proyecto en Vercel con SQLite:** su disco no ofrece persistencia durable. Antes de publicar se necesita base externa, revisión de seguridad y de datos personales, y revisión clínica del test. Los recursos gráficos públicos usados como referencia deben tener autorización de reutilización para el despliegue.
