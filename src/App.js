import { useEffect, useRef, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import './App.css';
import { Pokemon } from './components/Pokemon';
import useFetch from './hooks/useFetch';
import Nav from './components/layout/Nav';

function App() {

  const [pokemon, setPokemon] = useState("");
  const [showBackToSearch, setShowBackToSearch] = useState(false);
  const headerRef = useRef(null);
  const { loading, status, refetch, pokemon: selectedPokemon } = useFetch();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !headerRef.current) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setShowBackToSearch(!entry.isIntersecting);
    });

    observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = e => {
    const search = e.target.value
    setPokemon(search.toLowerCase())
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    refetch(pokemon)
    setPokemon("");
  }

  return (
      <div className='App'>
      <Nav />
      <header className="App__header" ref={headerRef}>
        <div className="App__intro">
          <p className="App__eyebrow">Pokémon database</p>
          <h1>PokeSearch</h1>
          <p className="App__subtitle">Discover stats and artwork for any Pokémon.</p>
        </div>
        <form onSubmit={e=>handleSubmit(e)}>
          <label className="sr-only" htmlFor="pokemon-search">Search for a Pokémon</label>
          <input 
            id="pokemon-search"
            name="pokemon"
            onChange={e=>handleChange(e)}
            type='text' 
            placeholder="Try “Squirtle” or “7”…"
            autoComplete="off"
            value={pokemon}
            required
          />
          <button 
            type='submit'
            disabled={loading}
          >{loading ? 'Searching…' : 'Search'}</button>
        </form>
      </header>
      <main className='display' aria-live="polite" aria-busy={loading}>
        {status === 'loading' && (
          <div className='display__loading'>Loading, please wait…</div>
        )}
        {status === 'error' && (
          <div className='display__error'>
            Pokémon not found. Try another name or ID.
          </div>
        )}
        {status === 'success' && selectedPokemon ? (
          <Pokemon poke={selectedPokemon} />
        ) : (
          status !== 'loading' &&
          status !== 'error' && (
            <div className="display__empty">
              <span className="display__empty__icon" aria-hidden="true">✦</span>
              <p>Start your search to reveal a Pokémon.</p>
            </div>
          )
        )}
      </main>
      {showBackToSearch && (
        <button
          aria-label="Volver al buscador"
          className="back-to-search"
          onClick={() => headerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          type="button"
        >
          <FiSearch aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default App;
