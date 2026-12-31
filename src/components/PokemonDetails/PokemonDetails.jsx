import { FiBookOpen, FiInfo } from 'react-icons/fi';
import { ResourceDetail } from './ResourceDetail';
import { ResourceList } from './ResourceList';
import { useResourceDetails } from './useResourceDetails';
import './pokemonDetails.css';

export const PokemonDetails = ({ moves = [], abilities = [], onResourceSelect }) => {
  const {
    detail, error, loading, selectedKey, selectResource,
  } = useResourceDetails(onResourceSelect);

  return (
    <section className="pokemon-details" aria-label="Pokémon moves and abilities">
      <div className="pokemon-details__columns">
        <div className="resource-section">
          <div className="resource-section__title">
            <FiBookOpen aria-hidden="true" />
            <h3>Moves</h3>
            <span>{moves.length}</span>
          </div>
          {moves.length > 0 ? (
            <ResourceList
              category="move"
              onResourceSelect={selectResource}
              resources={moves}
              selectedKey={selectedKey}
            />
          ) : <p className="resource-section__empty">No moves available.</p>}
        </div>

        <div className="resource-section">
          <div className="resource-section__title">
            <FiInfo aria-hidden="true" />
            <h3>Abilities</h3>
            <span>{abilities.length}</span>
          </div>
          {abilities.length > 0 ? (
            <ResourceList
              category="ability"
              onResourceSelect={selectResource}
              resources={abilities}
              selectedKey={selectedKey}
            />
          ) : <p className="resource-section__empty">No abilities available.</p>}
        </div>
      </div>

      {selectedKey && (
        <ResourceDetail
          category={selectedKey.startsWith('move:') ? 'move' : 'ability'}
          detail={detail}
          error={error}
          loading={loading}
        />
      )}
    </section>
  );
};
