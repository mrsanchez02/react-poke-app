import axios from 'axios';
import { POKE_API_BASE_URL } from '../constants/api';

export const fetchPokemon = (pokemonQuery, config) =>
  axios.get(`${POKE_API_BASE_URL}/pokemon/${pokemonQuery}`, config);
