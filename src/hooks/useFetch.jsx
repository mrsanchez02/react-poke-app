import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { mapPokemonResponse } from '../services/pokemonMapper';

const initialSearchState = {
  status: 'idle',
  pokemon: null,
  error: null,
};

const isRequestCancellation = error =>
  (typeof axios.isCancel === 'function' && axios.isCancel(error)) ||
  error?.code === 'ERR_CANCELED' ||
  error?.name === 'CanceledError';

const useFetch = () => {
  const [searchState, setSearchState] = useState(initialSearchState);
  const controllerRef = useRef(null);
  const requestIdRef = useRef(0);

  const refetch = pokemonQuery => {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonQuery}`;
    const requestId = requestIdRef.current + 1;

    controllerRef.current?.abort();
    controllerRef.current = new AbortController();
    requestIdRef.current = requestId;

    setSearchState({
      status: 'loading',
      pokemon: null,
      error: null,
    });

    axios
      .get(url, { signal: controllerRef.current.signal })
      .then(response => {
        if (requestId !== requestIdRef.current) return;

        setSearchState({
          status: 'success',
          pokemon: mapPokemonResponse(response.data),
          error: null,
        });
      })
      .catch(error => {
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
    [],
  );

  return {
    ...searchState,
    loading: searchState.status === 'loading',
    refetch,
  };
};

export default useFetch;
