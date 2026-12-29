import { useState } from 'react';
import axios from 'axios';
import { mapPokemonResponse } from '../services/pokemonMapper';

const initialSearchState = {
  status: 'idle',
  pokemon: null,
  error: null,
};

const useFetch = () => {
  const [searchState, setSearchState] = useState(initialSearchState);

  const refetch = pokemonQuery => {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonQuery}`;

    setSearchState({
      status: 'loading',
      pokemon: null,
      error: null,
    });

    axios
      .get(url)
      .then(response => {
        setSearchState({
          status: 'success',
          pokemon: mapPokemonResponse(response.data),
          error: null,
        });
      })
      .catch(error => {
        setSearchState({
          status: 'error',
          pokemon: null,
          error,
        });
      });
  };

  return {
    ...searchState,
    loading: searchState.status === 'loading',
    refetch,
  };
};

export default useFetch;
