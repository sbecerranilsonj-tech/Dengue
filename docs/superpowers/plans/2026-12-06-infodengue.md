# InfoDengue Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reconstruir una web pública y un monitoreo editables, funcionales y visualmente similares a InfoDengue.

**Architecture:** Next.js/TypeScript con rutas públicas y protegidas, datos persistidos en servidor y lógica del test aislada. La referencia sirve para observación visual, nunca para copiar registros de pacientes.

**Tech Stack:** Next.js, TypeScript, CSS, base de datos relacional y autenticación de servidor (proveedores concretos a decidir antes de integrar).

**Spec:** `docs/superpowers/specs/2026-12-06-infodengue-design.md`

## Global Constraints

- No copiar ni exportar datos personales de la web actual; pruebas con datos ficticios.
- No guardar credenciales ni claves en el código ni en el cliente.
- El resultado del test es orientativo y sus reglas necesitan revisión clínica antes de producción.
- Verificar diseño en escritorio y móvil.

## Review Focus

- Acceso anónimo a `/monitoreo`: redirigir sin entregar registros.
- Campos incompletos o inválidos: no crear registros y mostrar un error claro.
- Envío duplicado: no duplicar registros por doble clic accidental.
- Eliminación accidental: pedir confirmación y verificar autorización en servidor.
- Datos de entrada con HTML o caracteres especiales: mostrar texto sin ejecutarlo.

---

### Task 1: Inventario verificable

**Files:**
- Create: `docs/reference/routes.md`
- Create: `docs/reference/screenshots/` (capturas de páginas públicas y panel sin datos personales visibles)

**Interfaces:**
- Produces: lista de rutas reales, campos, acciones, estados y medidas visuales para las tareas siguientes.

- [x] Recorrer los enlaces desde la navegación (no adivinar rutas) y registrar páginas y flujos en `docs/reference/routes.md`.
- [x] Registrar campos y validaciones visibles del test, formulario vecinal y panel sin enviar, exportar ni cambiar registros.
- [x] Completar capturas de escritorio y móvil de las páginas informativas y test; el acceso conserva la captura entregada por el usuario (móvil pendiente por redirección de sesión).
- [ ] Verificar que cada ruta y control observado tenga una entrada en el inventario.

### Task 2: Web pública

**Files:**
- Create: `package.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Create: `src/components/site-header.tsx`, `src/components/site-footer.tsx`
- Create: `src/app/consejos/page.tsx`, `src/app/transmision/page.tsx`, `src/app/prevencion/page.tsx`
- Create: `src/app/que-es/page.tsx`, `src/app/signos-alarma/page.tsx`
- Test: `tests/public-navigation.spec.ts`

**Interfaces:**
- Consumes: `docs/reference/routes.md`.
- Produces: páginas públicas navegables con encabezado y pie compartidos.

- [ ] Escribir prueba de navegación pública y respuesta móvil con las rutas confirmadas en el inventario.
- [ ] Ejecutarla y comprobar que falla antes de crear las páginas.
- [x] Crear el proyecto mínimo y las páginas públicas iniciales; pendiente ajuste visual fino y funciones interactivas.
- [ ] Ejecutar pruebas y comparar capturas en escritorio y móvil; corregir diferencias notables.

### Task 3: Test orientativo

**Files:**
- Create: `src/app/evaluacion/page.tsx`, `src/features/evaluacion/classify.ts`, `src/features/evaluacion/classify.test.ts`
- Test: `tests/evaluacion.spec.ts`

**Interfaces:**
- Produces: `classifyEvaluation(input: EvaluationInput): EvaluationResult` con entradas tipadas según `docs/reference/routes.md`.
- Consumes: componentes públicos de Task 2.

- [ ] Escribir pruebas para preguntas obligatorias, síntomas de alarma y gravedad, valores desconocidos y resultados; incluir aviso de orientación.
- [ ] Ejecutar pruebas para verificar fallo inicial.
- [ ] Implementar formulario y lógica aislada; marcar reglas no verificables para revisión clínica, no inventarlas como diagnóstico.
- [ ] Ejecutar pruebas unitarias y de navegador y revisar resultado móvil.

### Task 4: Datos y acceso privado

**Files:**
- Create: `src/lib/db.ts`, `src/lib/auth.ts`, `src/app/acceso-monitoreo/page.tsx`, `src/app/monitoreo/layout.tsx`
- Create: `src/features/evaluacion/records.ts`, `src/features/reportes/records.ts`
- Test: `tests/auth.spec.ts`, `src/features/evaluacion/records.test.ts`, `src/features/reportes/records.test.ts`

**Interfaces:**
- Produces: `requireMonitorSession()` y almacenamiento de evaluaciones/reportes autorizado en servidor.
- Consumes: los modelos de evaluación y formulario documentados en Task 1.

- [ ] Elegir proveedor de almacenamiento y método de credenciales con el usuario antes de conectar recursos externos.
- [ ] Escribir pruebas de sesión, acceso anónimo, entradas inválidas, duplicados y texto HTML.
- [ ] Verificar fallo inicial; implementar esquema, sesiones de servidor y controles de autorización.
- [ ] Ejecutar pruebas de acceso y persistencia con datos ficticios, sin reutilizar la contraseña compartida en el chat.

### Task 5: Reportes y monitoreo

**Files:**
- Create: `src/app/monitoreo/page.tsx`, `src/app/monitoreo/evaluaciones/page.tsx`, `src/app/monitoreo/reportes/page.tsx`
- Create: `src/features/reportes/report-form.tsx`, `src/features/evaluacion/monitor-form.tsx`
- Test: `tests/monitor.spec.ts`, `tests/reportes.spec.ts`

**Interfaces:**
- Consumes: `requireMonitorSession()` y módulos de registros de Task 4.
- Produces: panel, filtros, creación, edición, eliminación confirmada y exportaciones compatibles con el inventario.

- [ ] Escribir pruebas de formulario público, filtros, acciones autorizadas, exportaciones y eliminación confirmada.
- [ ] Verificar fallo inicial; implementar formularios, panel y acciones en servidor.
- [ ] Ejecutar pruebas unitarias y E2E; comparar capturas públicas y privadas sin mostrar datos reales.
- [ ] Documentar diferencias inevitables con el sitio original y bloquear lanzamiento clínico hasta revisar sus reglas.

**Estado intermedio actualizado:** SQLite local y tablas de Better Auth migradas; los reportes públicos se validan y guardan (comprobado en navegador con un registro ficticio temporal que se borró después). `/monitoreo` redirige a login sin sesión. La primera cuenta aún no se ha creado porque los valores introducidos en la tarjeta privada no cumplieron la longitud mínima; sin ella no se ha verificado el flujo autenticado completo. Las evaluaciones son ficticias y siguen deshabilitadas hasta validación clínica. No hay exportaciones ni edición/eliminación.

**Test Semáforo (actualización):** `/evaluacion` ahora calcula orientación local con las reglas de respaldo visibles en `/assets/js/portal.js` del sitio de referencia. Cubierto por pruebas de los cuatro niveles, prioridad de signos graves y fase crítica. No se envían ni almacenan nombres o respuestas. El endpoint privado `/api/evaluar.php` no se contrastó con casos en producción porque las peticiones pueden crear registros en la base del sitio original; no afirmar equivalencia con su algoritmo privado ni validación clínica independiente.
