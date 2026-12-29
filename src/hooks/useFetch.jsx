import {useState} from 'react';
import axios from 'axios';
import { mapPokemonResponse } from '../services/pokemonMapper';

const useFetch = () => {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [choosenPokemon, setChoosenPokemon] = useState({
    id:0,
    name:"",
    img:"",
    hp:0,
    attack:0,
    defense:0,
    speed:0,
    type:""
  });

  const refetch = (POKE) => {
    let URL = `https://pokeapi.co/api/v2/pokemon/${POKE}`;
    setLoading(true);
    axios.get(URL)
    .then(res => {
      setData(res)
      setChoosenPokemon(mapPokemonResponse(res.data))
      setError(false)
    })
    .catch(err => {
      setError(err);
    })
    .finally(()=> {
      setLoading(false)
    });
  }

  return {data,loading,error, setError, refetch,choosenPokemon}
}

export default useFetch;
