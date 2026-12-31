import { useRef } from 'react'
import './pokemon.css'
import { POKEMON_PLACEHOLDER } from '../utils/pokemonImage';
import { PokemonDetails } from './PokemonDetails/PokemonDetails';

export const Pokemon = ({poke}) => {
  const cardRef = useRef(null);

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
        <h2 className='pokemon__card__title'>{poke.name}</h2>
        <img
          src={poke.img}
          alt={poke.name ? `${poke.name} artwork` : 'Pokémon artwork'}
          width="200"
          height="200"
          loading="lazy"
          onError={handleImageError}
        />
      </div>

      <div className='content'>
        <p><span>Type:</span> {poke.type}</p>
        <p><span>HP:</span> {poke.hp}</p>
        <p><span>Attack:</span> {poke.attack}</p>
        <p><span>Defense:</span> {poke.defense}</p>
        <p><span>Speed:</span> {poke.speed}</p>
      </div>
      <PokemonDetails
        moves={poke.moves}
        abilities={poke.abilities}
        onResourceSelect={focusCard}
      />
    </div>
  )
}
