# Feature Spec: Persistencia via LocalStorage

## Goal
Guardar el estado de la lista de tareas en LocalStorage para que sobreviva a recargas de página.

## Behavior
- **On app load:** Leer el estado desde LocalStorage. Si no hay datos inicializar la lista de tareas con un arreglo vacío `iTodo[]`.
- **On state change:** Sincronizar el LocalStorage en tiempo real para que siempre refleje el estado actual de la app.

## Implementation
- Lo haremos en varias etapas de complejidad y abstracción crecientes.
- Iniciaremos lo más simple posible, con funciones que actualicen el LocalStorage que se llamarán cuando cambie el estado en App.

## Constraints
- No usar librerías de terceros
- No refactorizar código no relacionado

## Definition of Done
- [ ] Los Todos persisten luego de refrescar la página.
- [ ] Agregar, editar, borrar o cambiar `todo.isCompleted` actualiza LocalStorage de inmediato.
- [ ] Una carga de la app sin datos en LocalStorage inicializa el estado con una lista vacía y sin errores.
- [ ] `pnpm build` se completa sin errores de tipo ni de lint.

## Before You Start
1. Revisa cómo se maneja el estado en `App.tsx`
2. Crea un plan de acción detallado (archivos a crear, archivos a modificar, cambios por archivo)
3. **Espera aprobación antes de escribir código**
4. Si algo no está claro preguntame, no asumas
