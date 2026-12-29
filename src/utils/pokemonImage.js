export const POKEMON_PLACEHOLDER = `${process.env.PUBLIC_URL || ''}/pokemon-placeholder.svg`;

export const getPokemonImage = (pokemon) => {
  const sprites = pokemon?.sprites;

  return (
    sprites?.other?.['official-artwork']?.front_default ||
    sprites?.other?.home?.front_default ||
    sprites?.front_default ||
    POKEMON_PLACEHOLDER
  );
};
