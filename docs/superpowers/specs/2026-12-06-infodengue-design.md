# Reconstrucción de InfoDengue — diseño

## Intención
Crear una implementación propia y editable de la web pública y el monitoreo de https://infodengue.vercel.app/, para mantenerla y mejorarla sin acceso al repositorio privado original.

## Alcance y límites
- Reproducir las pantallas y flujos públicos, el Test Semáforo, los reportes vecinales y el acceso y panel de monitoreo; comparar escritorio y móvil con la referencia.
- Construir una base de datos nueva y protegida; usar únicamente datos ficticios durante el desarrollo. No descargar ni migrar registros personales del sitio actual.
- Mantener avisos de que el test es orientativo y no sustituye atención médica; la lógica clínica requiere revisión de un profesional antes de uso real.
- No asumir PHP ni prometer recuperar código servidor, reglas internas o fuentes privadas desde el navegador.
- Mejoras no especificadas y despliegue de producción quedan fuera de esta primera entrega.

## Aproximaciones
- Copia estática: permite igualar la apariencia rápido, pero no sirve para el monitoreo. Descartada.
- Herramienta automática de clonado: acelera extracción de estilos, pero no reconstruye con fiabilidad autenticación, base de datos ni reglas clínicas. Solo apoyo opcional tras revisar seguridad.
- Reconstrucción funcional por etapas: inventario de referencia, páginas públicas, test y panel con almacenamiento nuevo y pruebas. Elegida por el usuario.

## Arquitectura propuesta
Proyecto nuevo en Next.js/TypeScript: rutas públicas y protegidas, componentes compartidos, SQLite local y autenticación del personal en servidor mediante Better Auth. El usuario aclaró que primero quiere desarrollar y probar localmente; no necesita PostgreSQL ni una cuenta externa ahora. La futura migración a Vercel requerirá cambiar a almacenamiento persistente externo; SQLite en el filesystem de Vercel no sirve para datos duraderos. Separar clasificación orientativa, validación de entradas y acceso a registros; no colocar credenciales en el cliente ni en el repositorio.

## Reconocimiento inicial
- Inicio `/`: hero, tarjetas informativas, acceso al test y pie con centro de salud.
- `/evaluacion`: nombre, residencia o visita a zona de riesgo, fase y síntomas; resultado verde/amarillo/rojo y aviso orientativo. La ruta `/semaforo` no existe.
- `/consejos`: recomendaciones y formulario de consulta/reporte.
- `/transmision`, `/prevencion`: páginas informativas.
- `/que-es`, `/signos-alarma`: páginas informativas adicionales; `/prevencion` incluye una calculadora orientativa de hidratación.
- `/acceso-monitoreo`: ingreso con usuario y contraseña.
- `/monitoreo`: resumen de evaluaciones y reportes.
- `/monitoreo/evaluaciones`: filtros por nivel, alta, edición, eliminación y exportaciones Excel/PDF; contienen datos personales, no copiarlos.
- Queda por verificar el resto de enlaces reales, los campos de reportes y formularios, las pantallas móviles y los estados de error antes de codificar cada parte.

## Pendiente del implementador
Documentar rutas y capturas de referencia; establecer comportamiento visible de formularios sin enviar información; diseñar pruebas de autorización, persistencia, validación y accesibilidad. No utilizar datos reales del servicio público en pruebas.
