import { getStat, mapPokemonResponse } from './pokemonMapper';

const stats = [
  { base_stat: 90, stat: { name: 'speed' } },
  { base_stat: 44, stat: { name: 'hp' } },
  { base_stat: 48, stat: { name: 'attack' } },
  { base_stat: 65, stat: { name: 'defense' } },
];

test('finds a stat by name instead of relying on its array position', () => {
  expect(getStat(stats, 'speed')).toBe(90);
  expect(getStat(stats, 'hp')).toBe(44);
});

test('returns zero when a stat is missing', () => {
  expect(getStat(stats, 'special-attack')).toBe(0);
});

test('maps a PokeAPI response into the card model', () => {
  const pokemon = mapPokemonResponse({
    id: 7,
    name: 'squirtle',
    sprites: { front_default: 'https://example.com/squirtle.png' },
    stats,
    types: [{ type: { name: 'water' } }],
    moves: [{ move: { name: 'water-gun' } }],
    abilities: [{ ability: { name: 'torrent' } }],
  });

  expect(pokemon).toMatchObject({
    id: 7,
    name: 'squirtle',
    hp: 44,
    attack: 48,
    defense: 65,
    speed: 90,
    type: 'water',
  });
  expect(pokemon.moves).toHaveLength(1);
  expect(pokemon.abilities).toHaveLength(1);
});

test('maps every Pokémon type into the card model', () => {
  const pokemon = mapPokemonResponse({
    types: [
      { type: { name: 'water' } },
      { type: { name: 'flying' } },
    ],
  });

  expect(pokemon.type).toBe('water, flying');
});
