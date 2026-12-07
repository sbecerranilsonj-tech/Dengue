# Comparación funcional y visual — 7 de diciembre de 2026

Referencias: https://infodengue.vercel.app/ y http://localhost:3000/ (contenedor local). Inspección de escritorio 1440 × 900 y móvil 390 × 844. Se usaron pantallas públicas; **no se capturaron tablas con datos sanitarios ni se enviaron formularios al sitio original**. Las capturas comparativas viven en `.openchamber/screenshots/`, excluidas de Git.

## Resultado

La reconstrucción **no tiene aún la misma apariencia ni funcionalidad** que la referencia. La portada conserva la foto del centro, el mosquito, los cinco temas y los enlaces principales, pero difiere especialmente en móvil. Los contenidos interiores están abreviados. El panel privado y la persistencia de evaluaciones no son equivalentes.

| Área | Original | Reconstrucción | Estado |
| --- | --- | --- | --- |
| Encabezado | Navegación en píldoras con iconos, búsqueda funcional, semáforo y monitoreo | Enlaces sin iconos ni búsqueda | Parcial |
| Portada, escritorio | Titular, mosquito sobre círculo azul, fotografía, franja diagonal, cinco tarjetas; CTA de test persistente | Mismos recursos principales y cinco tarjetas; composición, iconos, copy y botones diferentes; falta CTA persistente en escritorio | Parcial |
| Portada, móvil | Título compacto, mosquito junto al texto; ambos CTA a ancho completo; fotografía y primera tarjeta visibles en el primer tramo; barra fija de test y llamada | Título mucho mayor con saltos de línea; CTA más estrechos; fotografía y tarjetas quedan más abajo; barra fija distinta | Diferencia importante |
| Tipografía | Fuente Segoe UI/system; titular con peso 900 | Arial/Helvetica; titular peso 700. En móvil se inspeccionó `h1` original ~50 px y clon 64 px | Diferencia importante |
| `/que-es` | Texto extenso de tres fases, contexto clínico y dos CTA | Resumen abreviado y solo CTA al test | Parcial |
| `/signos-alarma` | Señales y umbrales detallados, CTA al test y teléfono | Señales resumidas y teléfono | Parcial |
| `/transmision` | Explicación y riesgos detallados | Mismo tema, contenido resumido | Parcial |
| `/prevencion` | Prevención detallada, hidratación interactiva con peso, presets y contador de vasos | Prevención abreviada sin calculadora ni contador | **Falta funcionalidad** |
| `/consejos` | Formulario público con validación y ticket | Formulario con validación y guardado local; no se verificó flujo con el mismo ticket | Parcial |
| `/evaluacion` | Tres preguntas, resultado visual, flujo de clasificación, estadísticas e historial; intenta servidor original y usa respaldo local si falla | Tres preguntas, cuatro niveles y botón Limpiar; cálculo solo local sin registro ni estadísticas reales | Parcial |
| `/monitoreo` | Panel con registros y acciones de evaluación y reportes | Sin sesión redirige al login; evaluación ficticia y reportes locales; no se probó login autenticado porque falta crear cuenta | **Falta funcionalidad** |

## Interacciones comprobadas

- «Conoce más» en ambas portadas navega a `/que-es`.
- El buscador de la referencia muestra «Signos de Alarma» al escribir `alarma`; en el clon no existe campo de búsqueda.
- En la referencia, escribir `70` kg en `/prevencion` muestra «2500 mL/día (basal)» y «10 vasos»; en el clon no existe el campo.
- En el clon, el Test con nombre ficticio, zona de riesgo y sangrado muestra semáforo rojo / Grupo C; «Limpiar» vuelve al estado inicial. **No se enviaron respuestas al test original** porque la petición puede crear un expediente real.
- Sin sesión, la ruta local `/monitoreo` redirige a `/acceso-monitoreo`. El sitio original conservaba una sesión en el navegador de inspección: no se abrieron tablas ni detalles de personas.
- En pruebas anteriores, un reporte ficticio enviado a `/consejos` del clon quedó guardado en SQLite y fue eliminado después; el formulario original no se envió.

## Prioridad recomendada

1. Igualar portada y encabezado en móvil y escritorio: tipografía, dimensiones, espaciado, iconos, botones y barra fija.
2. Completar buscador y calculadora de hidratación; probar estados de error, limpieza y navegación.
3. Restaurar contenido y CTA faltantes de artículos, sin copiar ni importar expedientes.
4. Completar y comprobar el monitoreo autenticado con datos **únicamente ficticios**; evaluar equivalencia del test sin contaminar la base original.

La documentación y capturas no prueban «todos los botones»: exportar, editar, eliminar, cerrar sesión y envío del test en la web original permanecen sin probar por riesgo de modificar datos reales. Tampoco se han cotejado estilos calculados de cada componente en todas las páginas; esta es una primera auditoría de diferencias evidentes.
