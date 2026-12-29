# Plan de mejora: Clean Code y SOLID

Este documento registra las mejoras propuestas para reducir el acoplamiento, corregir riesgos funcionales y facilitar el mantenimiento de PokeSearch.

## Prioridad 1 — Correcciones funcionales

### Corregir el mapeo de estadísticas

`src/hooks/useFetch.jsx` usa índices fijos de `stats`. El índice `4` corresponde a `special-defense`, no a `speed`.

Reemplazar el acceso por índice por una búsqueda por nombre:

```js
const getStat = (stats, name) =>
  stats.find(({ stat }) => stat.name === name)?.base_stat ?? 0;
```

También considerar el soporte de múltiples tipos en lugar de mostrar solo el primero.

### Limpiar resultados después de un error

Si una búsqueda nueva falla, el Pokémon anterior puede continuar visible junto al mensaje de error.

Usar un estado explícito para evitar combinaciones inconsistentes:

```js
{
  status: 'idle' | 'loading' | 'success' | 'error',
  pokemon: null,
  error: null
}
```

### Evitar respuestas fuera de orden

Cancelar la petición anterior cuando comienza una nueva búsqueda usando `AbortController` o un mecanismo equivalente.

## Prioridad 2 — Separación de capas

Crear una capa de acceso a datos:

```text
src/api/pokeApi.js
src/services/pokemonMapper.js
src/hooks/usePokemon.js
src/constants/api.js
```

Responsabilidades:

- `pokeApi.js`: llamadas HTTP a PokeAPI.
- `pokemonMapper.js`: transformar la respuesta externa a un modelo propio de la aplicación.
- `usePokemon.js`: gestionar loading, error, cancelación y resultado.
- `api.js`: URLs y configuración compartida.

Los componentes no deberían importar Axios ni conocer las URLs de PokeAPI directamente.

## Prioridad 3 — Refactorización de componentes

### `App`

Extraer responsabilidades en componentes o hooks independientes:

- `SearchForm`
- `SearchStatus`
- `BackToSearchButton`
- `useHeaderVisibility`

`App` debería limitarse a coordinar el estado principal y componer la página.

### `Pokemon`

Eliminar el estado local duplicado de `poke`:

```js
const [pokemon, setPokemon] = useState({});
```

El componente debe renderizar directamente la prop recibida. No es necesario copiarla mediante `useEffect`.

### `PokemonDetails`

Separar el componente actual en piezas pequeñas:

```text
src/components/PokemonDetails/
├── PokemonDetails.jsx
├── ResourceList.jsx
├── ResourceDetail.jsx
├── TypeBadge.jsx
├── useResourceDetails.js
└── pokemonDetails.css
```

El objetivo es separar:

- Render de movimientos.
- Render de habilidades.
- Carga y cache de recursos.
- Badges e iconos de tipos.
- Presentación de detalles.

## Prioridad 4 — Nombres y contratos

Renombrar variables ambiguas o incorrectas:

| Actual | Propuesto |
| --- | --- |
| `choosenPokemon` | `selectedPokemon` |
| `POKE` | `pokemonQuery` |
| `URL` | `url` |
| `refetch` | `searchPokemon` |
| `data` | eliminarlo si no se consume |
| `setError` expuesto | gestionar el error dentro del hook |

Definir contratos para props y modelos mediante `PropTypes`, JSDoc o una migración gradual a TypeScript.

## Prioridad 5 — Constantes y configuración

Centralizar valores repetidos:

```text
src/constants/api.js
src/constants/pokemonTypes.js
src/constants/ui.js
```

Mover a constantes:

- URLs de PokeAPI.
- Mapa de iconos por tipo.
- Etiquetas de tipos.
- Textos repetidos de estados.
- Colores compartidos si se reutilizan fuera de CSS.

## Prioridad 6 — Testing

Añadir cobertura para:

- Mapeo correcto de `speed` y demás estadísticas por nombre.
- Pokémon con múltiples tipos.
- Limpieza del resultado anterior tras un error.
- Peticiones canceladas o respuestas fuera de orden.
- Estados vacíos de movimientos y habilidades.
- Error al cargar el detalle de un movimiento o habilidad.
- Reutilización de recursos desde cache.
- Fallback cuando no existe descripción en inglés.
- Autoscroll al seleccionar recursos.
- Botón para volver al buscador cuando el header no está visible.

Comandos de verificación:

```bash
npm run test:ci
npm run test:e2e
npm run build
```

## Prioridad 7 — Formato y consistencia

Incorporar Prettier y scripts de formato:

```json
{
  "format": "prettier --write .",
  "format:check": "prettier --check ."
}
```

Mantener una convención única para:

- Semicolons.
- Comillas.
- Espaciado.
- Nombres de funciones y variables.
- Formato de componentes y hooks.

## Relación con SOLID

- **Single Responsibility:** separar red, transformación, estado y presentación.
- **Open/Closed:** usar configuraciones extensibles para tipos y categorías de recursos.
- **Liskov Substitution:** definir modelos consistentes para los datos consumidos por componentes.
- **Interface Segregation:** entregar a cada componente solo las props que necesita.
- **Dependency Inversion:** abstraer Axios y PokeAPI detrás de una capa de servicios.

## Orden recomendado de ejecución

1. Corregir el mapeo de estadísticas.
2. Normalizar el estado de búsqueda y limpiar resultados fallidos.
3. Añadir cancelación de peticiones.
4. Crear la capa `api` y el mapper.
5. Refactorizar `useFetch` a `usePokemon`.
6. Eliminar estado derivado en `Pokemon`.
7. Dividir `PokemonDetails`.
8. Renombrar variables y centralizar constantes.
9. Ampliar pruebas unitarias y E2E.
10. Añadir Prettier y ejecutar la verificación completa.
