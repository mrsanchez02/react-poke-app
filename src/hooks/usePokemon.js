import { useEffect, useRef, useState } from 'react';
import { fetchPokemon } from '../api/pokeApi';
import { mapPokemonResponse } from '../services/pokemonMapper';

const initialSearchState = {
  status: 'idle',
  pokemon: null,
  error: null,
};

const isRequestCancellation = (error) =>
  error?.code === 'ERR_CANCELED' || error?.name === 'CanceledError';

const usePokemon = () => {
  const [searchState, setSearchState] = useState(initialSearchState);
  const controllerRef = useRef(null);
  const requestIdRef = useRef(0);

  const searchPokemon = (pokemonQuery) => {
    const requestId = requestIdRef.current + 1;

    controllerRef.current?.abort();
    controllerRef.current = new AbortController();
    requestIdRef.current = requestId;

    setSearchState({
      status: 'loading',
      pokemon: null,
      error: null,
    });

    fetchPokemon(pokemonQuery, { signal: controllerRef.current.signal })
      .then((response) => {
        if (requestId !== requestIdRef.current) return;

        setSearchState({
          status: 'success',
          pokemon: mapPokemonResponse(response.data),
          error: null,
        });
      })
      .catch((error) => {
        if (requestId !== requestIdRef.current || isRequestCancellation(error)) {
          return;
        }

        setSearchState({
          status: 'error',
          pokemon: null,
          error,
        });
      });
  };

  useEffect(
    () => () => {
      controllerRef.current?.abort();
    },
    []
  );

  return {
    ...searchState,
    loading: searchState.status === 'loading',
    searchPokemon,
  };
};

export default usePokemon;
