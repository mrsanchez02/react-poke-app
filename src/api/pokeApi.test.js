import axios from 'axios';
import { fetchPokemon } from './pokeApi';

jest.mock('axios');

test('fetches a Pokémon using the shared API base URL', () => {
  const config = { signal: new AbortController().signal };

  fetchPokemon('squirtle', config);

  expect(axios.get).toHaveBeenCalledWith(
    'https://pokeapi.co/api/v2/pokemon/squirtle',
    config,
  );
});
