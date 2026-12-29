import React, { useEffect, useRef, useState } from 'react'
import './pokemon.css'
import { POKEMON_PLACEHOLDER } from '../utils/pokemonImage';
import { PokemonDetails } from './pokemonDetails';

export const Pokemon = ({poke}) => {

  const [pokemon, setPokemon] = useState({});
  const cardRef = useRef(null);

  useEffect(()=>{
    if(typeof(poke)!=='undefined') return setPokemon(poke);
  },[poke])

  const handleImageError = (event) => {
    if (event.currentTarget.src.endsWith(POKEMON_PLACEHOLDER)) return;
    event.currentTarget.src = POKEMON_PLACEHOLDER;
  };

  const focusCard = () => {
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="pokemon__card" ref={cardRef}>
      
      <div className="pokemon__card__header">
        <h2 className='pokemon__card__title'>{pokemon.name}</h2>
        <img
          src={pokemon.img}
          alt={pokemon.name ? `${pokemon.name} artwork` : 'Pokémon artwork'}
          width="200"
          height="200"
          loading="lazy"
          onError={handleImageError}
        />
      </div>

      <div className='content'>
        <p><span>Type:</span> {pokemon.type}</p>
        <p><span>HP:</span> {pokemon.hp}</p>
        <p><span>Attack:</span> {pokemon.attack}</p>
        <p><span>Defense:</span> {pokemon.defense}</p>
        <p><span>Speed:</span> {pokemon.speed}</p>
      </div>
      <PokemonDetails
        moves={pokemon.moves}
        abilities={pokemon.abilities}
        onResourceSelect={focusCard}
      />
    </div>
  )
}
