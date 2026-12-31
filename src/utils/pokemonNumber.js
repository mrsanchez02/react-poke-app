export const formatPokemonNumber = (id) =>
  id === undefined || id === null ? '' : String(id).padStart(4, '0');
