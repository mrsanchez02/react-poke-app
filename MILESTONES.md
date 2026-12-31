# PokeSearch — Milestones

Checklist de mejoras de Clean Code y SOLID. Cada milestone se marca cuando está
implementado y verificado por pruebas.

## Estado actual

- [x] **Paso 1 — Corregir el mapeo de estadísticas**
  - [x] Buscar las estadísticas por nombre (`hp`, `attack`, `defense`, `speed`).
  - [x] Usar `0` como fallback cuando una estadística no existe.
- [x] **Paso 2 — Normalizar el estado de búsqueda**
  - [x] Unificar el estado en `status`, `pokemon` y `error`.
  - [x] Limpiar el Pokémon anterior al iniciar una nueva búsqueda.
  - [x] Limpiar el Pokémon anterior cuando la búsqueda falla.
  - [x] Cubrir la regresión con una prueba de componente.
- [x] **Paso 3 — Cancelar peticiones y evitar respuestas fuera de orden**
  - [x] Cancelar la petición anterior con `AbortController`.
  - [x] Ignorar respuestas de peticiones obsoletas.
  - [x] Ignorar errores producidos por cancelación.
- [x] **Paso 4 — Crear la capa de acceso a datos**
  - [x] `src/api/pokeApi.js`
  - [x] `src/constants/api.js`
  - [x] Mantener el mapper aislado en `src/services/pokemonMapper.js`.
- [x] **Paso 5 — Renombrar `useFetch` a `usePokemon`**
  - [x] Renombrar el archivo y el hook.
  - [x] Renombrar `refetch` a `searchPokemon`.
- [x] **Paso 6 — Eliminar estado derivado en `Pokemon`**
  - [x] Renderizar directamente la prop `poke`.
  - [x] Eliminar el `useEffect` y el estado local duplicado.
- [x] **Paso 7 — Dividir `PokemonDetails`**
  - [x] Separar la lista de recursos y el detalle.
  - [x] Extraer `TypeBadge`.
  - [x] Extraer la carga y cache a `useResourceDetails`.
- [x] **Paso 8 — Renombrar variables y centralizar constantes**
- [x] Verificar y usar los nombres corregidos en pasos anteriores (`selectedPokemon`, `pokemonQuery`, `searchPokemon`).
- [x] Centralizar los mapas de tipos y textos de interfaz.
- [x] **Paso 9 — Ampliar pruebas unitarias y E2E**
- [x] Cubrir múltiples tipos, estados vacíos y errores de recursos.
- [x] Verificar cache, fallback de descripciones, cancelación y autoscroll.
- [x] **Paso 10 — Añadir Prettier y ejecutar la verificación completa**
- [x] Configurar Prettier y añadir scripts `format` y `format:check`.
- [x] Formatear el código y verificar unit tests, E2E y build.

## Comandos de verificación

```bash
npm run test:ci
npm run test:e2e
npm run build
```
