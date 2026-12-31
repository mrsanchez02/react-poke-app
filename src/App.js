import { useEffect, useRef, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import './App.css';
import { Pokemon } from './components/Pokemon';
import usePokemon from './hooks/usePokemon';
import Nav from './components/layout/Nav';
import { UI_TEXT } from './constants/ui';

function App() {

  const [pokemon, setPokemon] = useState("");
  const [showBackToSearch, setShowBackToSearch] = useState(false);
  const headerRef = useRef(null);
  const { loading, status, searchPokemon, pokemon: selectedPokemon } = usePokemon();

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
    searchPokemon(pokemon)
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
          <label className="sr-only" htmlFor="pokemon-search">{UI_TEXT.search.label}</label>
          <input 
            id="pokemon-search"
            name="pokemon"
            onChange={e=>handleChange(e)}
            type='text' 
            placeholder={UI_TEXT.search.placeholder}
            autoComplete="off"
            value={pokemon}
            required
          />
          <button 
            type='submit'
          >{loading ? UI_TEXT.search.loadingButton : UI_TEXT.search.idleButton}</button>
        </form>
      </header>
      <main className='display' aria-live="polite" aria-busy={loading}>
        {status === 'loading' && (
          <div className='display__loading'>{UI_TEXT.status.loading}</div>
        )}
        {status === 'error' && (
          <div className='display__error'>
            {UI_TEXT.status.error}
          </div>
        )}
        {status === 'success' && selectedPokemon ? (
          <Pokemon poke={selectedPokemon} />
        ) : (
          status !== 'loading' &&
          status !== 'error' && (
            <div className="display__empty">
              <span className="display__empty__icon" aria-hidden="true">✦</span>
              <p>{UI_TEXT.status.empty}</p>
            </div>
          )
        )}
      </main>
      {showBackToSearch && (
        <button
          aria-label={UI_TEXT.navigation.backToSearch}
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
