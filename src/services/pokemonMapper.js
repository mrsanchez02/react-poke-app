import { getPokemonImage } from '../utils/pokemonImage';

export const getStat = (stats = [], statName) =>
  stats.find(({ stat }) => stat?.name === statName)?.base_stat ?? 0;

export const mapPokemonResponse = (pokemonData) => {
  const stats = pokemonData?.stats || [];

  return {
    id: pokemonData.id,
    name: pokemonData.name,
    img: getPokemonImage(pokemonData),
    hp: getStat(stats, 'hp'),
    attack: getStat(stats, 'attack'),
    defense: getStat(stats, 'defense'),
    speed: getStat(stats, 'speed'),
    type:
      pokemonData.types
        ?.map(({ type }) => type?.name)
        .filter(Boolean)
        .join(', ') || '',
    moves: pokemonData.moves || [],
    abilities: pokemonData.abilities || [],
  };
};
