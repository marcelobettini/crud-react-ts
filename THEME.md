# Feature Spec: Tema de la aplicación

## Goal
Cambiar el tema de claro a oscuro y viceversa. Guardar la preferencia del usuario en LocalStorage.

## Behavior
- **On app load:** Leer el estado del tema desde LocalStorage. Si no hay datos inicializar con la preferencia del sistema. Si no se puede cargar la preferencia del sistema inciar en modo 'light'
- **On state change:** Sincronizar el LocalStorage en tiempo real para que siempre refleje el estado actual del tema.

## Implementation
- Poner un botón en la parte superior derecha, con un sol y una luna más el texto correspondiente (claro / oscuro).
- Respeta políticas de accesibilidad para el botón.
- Un custom hook useTheme es necesario. Este reutilizará el custom hook useLocalStorage.


## Constraints
- No usar librerías de terceros
- No refactorizar código no relacionado

## Definition of Done
- [ ] El tema persiste al cliquear en el botón.
- [ ] Actualiza LocalStorage de inmediato.
- [ ] Una carga de la app sin tema guardado en LocalStorage inicializa en modo claro o en el modo del sistema, si este existe.
- [ ] `pnpm build` se completa sin errores de tipo ni de lint.

## Before You Start
1. Crea un plan de acción detallado (archivos a crear, archivos a modificar, cambios por archivo)
2. **Espera aprobación antes de escribir código**
3. Si algo no está claro preguntame, no asumas
