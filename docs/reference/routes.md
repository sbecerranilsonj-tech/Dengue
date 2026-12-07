# Inventario inicial de InfoDengue

Referencia: https://infodengue.vercel.app/; inspección visual y navegación el 6 de diciembre de 2026. Solo se observaron interfaces; no se enviaron formularios ni se descargaron, alteraron o copiaron expedientes.

## Rutas públicas confirmadas

| Ruta | Pantalla / controles |
| --- | --- |
| `/` | Inicio: presentación, enlaces a cinco artículos, Test Semáforo, 113 Salud, acceso al monitoreo, buscador y menú adaptable. |
| `/que-es` | Definición y tres fases (febril, crítica, recuperación); enlaces al test y signos de alarma. |
| `/signos-alarma` | Señales de alarma y enlaces al test y al 113. |
| `/transmision` | Mecanismo de transmisión y grupos vulnerables. |
| `/prevencion` | Prevención, hidratación y advertencia de automedicación; calculadora orientativa con campo de peso en kg y botones de 15/70 kg; enlace a reportar criadero. |
| `/consejos` | Consejos y formulario de atención comunitaria. |
| `/evaluacion` | Test Semáforo y resumen de clasificaciones; enlace a historial. |
| `/acceso-monitoreo` | Formulario de usuario y contraseña (puede redirigir al panel si ya hay sesión). |

Rutas tentativas **inexistentes** (404): `/semaforo`, `/que-es-el-dengue`, `/signos-de-alarma`. Los enlaces de la navegación llevan a `/evaluacion`, `/que-es`, `/signos-alarma`.

## Formularios públicos

**Test `/evaluacion`:** `Tus nombres` (texto); residencia/visita a zona de riesgo (`Sí`/`No`); fase (`Febril`, `Crítica`, `Recuperación`, `No estoy seguro`); síntomas multiselección (`Fiebre ≤ 7 días`, `Dolor de cabeza`, `Dolor ocular`, `Dolor abdominal`, `Náuseas / Vómitos`, `Hinchazón`, `Sangrado`). El sitio marca dolor abdominal y vómitos como alarma, hinchazón y sangrado como grave. Botones `Evaluar con el Semáforo` y `Limpiar`. Resultados visuales: verde, amarillo, rojo; el listado administrativo también incluye `Preventivo`. **No se ejecutó el cálculo** para evitar generar registros. Su regla exacta y conducta ante campos incompletos aún no están verificadas; no inferir diagnóstico.

**Consejos `/consejos`:** `Tus nombres` (texto), `Tipo de registro` (`Consulta orientativa sobre dengue` → `consulta`; `Reporte de posible criadero` → `reporte_criadero`), `Detalle` (texto multilínea), `Enviar al Centro de Salud`. **No se envió el formulario.** Validaciones y respuesta posterior pendientes.

**Prevención `/prevencion`:** campo `Peso corporal del paciente (kg)`; botones de ejemplo `Niño 15 kg`, `Adulto 70 kg`. El cálculo exacto de hidratación no se comprobó.

**Acceso `/acceso-monitoreo`:** `Usuario`, `Contraseña`, `Ingresar al monitoreo`, retorno a web pública. En esta inspección se verificó que el acceso compartido funciona; no escribirlo en el proyecto.

## Rutas privadas observadas

| Ruta | Pantalla / controles |
| --- | --- |
| `/monitoreo` | Resumen con contadores por evaluación (rojo, amarillo, verde, preventivo) y reportes; navegación interna y cierre de sesión. |
| `/monitoreo/evaluaciones` | Tabla: ID, nombres, nivel, grupo, fecha, detalle y acciones; filtros todos/rojo/amarillo/verde/preventivo; enlaces de exportar Excel/PDF, nuevo, editar y eliminar; paginación. |
| `/monitoreo/evaluaciones?filtro=&nuevo=1` | Formulario en la misma página: nombres, zona sí/no, fase desconocida/febril/crítica/recuperación, síntomas multiselección iguales al test; guardar/cancelar. |
| `/monitoreo/reportes` | Tabla de reportes/consultas con ID, nombres, tipo, estado, fecha, detalle y acciones; filtros todos/pendiente/revisado; exportar Excel/PDF, nuevo, editar y eliminar. |
| `/monitoreo/reportes?filtro=&nuevo=1` | Formulario: nombres, tipo consulta/criadero, estado pendiente/revisado, detalle; guardar/cancelar. |

**Privacidad:** las tablas contienen nombres e información potencialmente sanitaria. No se guardaron capturas de estas tablas ni se inspeccionaron los detalles individuales, editar/eliminar, ni enlaces de exportación. Para comparaciones futuras utilizar registros ficticios en el proyecto nuevo.

## Referencias visuales

- Escritorio 1440 × 900, inicio: `../../.openchamber/screenshots/infodengue-inicio-escritorio-2026-12-07T00-39-01-497.jpg`.
- Móvil 390 × 844, inicio: `../../.openchamber/screenshots/infodengue-inicio-movil-2026-12-07T00-39-10-049.jpg`.
- Escritorio, test: `../../.openchamber/screenshots/infodengue-evaluacion-escritorio-2026-12-07T00-42-41-499.jpg`.
- Móvil, test: `../../.openchamber/screenshots/infodengue-evaluacion-movil-2026-12-07T00-42-48-445.jpg`.
- Escritorio/móvil, alarma: `../../.openchamber/screenshots/infodengue-alarma-escritorio-2026-12-07T00-42-41-638.jpg`, `../../.openchamber/screenshots/infodengue-alarma-movil-2026-12-07T00-42-48-466.jpg`.
- Escritorio, prevención: `../../.openchamber/screenshots/infodengue-prevencion-escritorio-2026-12-07T00-42-41-907.jpg`.
- Móvil, transmisión: `../../.openchamber/screenshots/infodengue-transmision-movil-2026-12-07T00-42-48-743.jpg`.
- Escritorio/móvil, definición: `../../.openchamber/screenshots/infodengue-que-es-escritorio-2026-12-07T00-52-11-466.jpg`, `../../.openchamber/screenshots/infodengue-que-es-movil-2026-12-07T00-52-26-408.jpg`.
- Escritorio/móvil, consejos: `../../.openchamber/screenshots/infodengue-consejos-escritorio-2026-12-07T00-52-07-448.jpg`, `../../.openchamber/screenshots/infodengue-consejos-movil-2026-12-07T00-52-18-953.jpg`.
- Escritorio, transmisión: `../../.openchamber/screenshots/infodengue-transmision-escritorio-2026-12-07T00-52-47-357.jpg`.
- Móvil, prevención: `../../.openchamber/screenshots/infodengue-prevencion-movil-2026-12-07T00-52-54-480.jpg`.
- Capturas proporcionadas por el usuario: póster/QR, Consejos en escritorio y formulario de acceso.
- Diseño visible: azul marino en encabezados/acciones principales, fondo azul muy claro, tarjetas blancas redondeadas, acentos turquesa y amarillo, botones persistentes 113 y test en móvil.

## Pendiente antes de implementar flujos clínicos o datos

- Confirmar comportamiento del resultado sin crear expedientes reales (idealmente con documentación del propietario o profesional responsable).
- Revisar si el buscador y el historial requieren rutas o estados adicionales.
- El acceso sin sesión no pudo recapturarse porque el navegador redirige a `/monitoreo` al conservar una sesión válida; existe la captura de escritorio compartida por el usuario. Falta captura móvil de acceso. No capturar panel con datos reales.
- Definir almacenamiento y autenticación de la reconstrucción antes de desplegarla.
