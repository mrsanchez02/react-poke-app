import { useRef, useState } from 'react';
import axios from 'axios';
import {
  GiBugNet,
  GiCircle,
  GiDragonHead,
  GiElectric,
  GiFairyWand,
  GiFeather,
  GiFire,
  GiGhost,
  GiGrass,
  GiIceCube,
  GiMoon,
  GiPoison,
  GiPsychicWaves,
  GiPunch,
  GiRock,
  GiSteelwingEmblem,
  GiWaterDrop,
} from 'react-icons/gi';
import { FiBookOpen, FiChevronDown, FiInfo, FiLoader } from 'react-icons/fi';
import './pokemonDetails.css';

const TYPE_ICONS = {
  bug: GiBugNet,
  dark: GiMoon,
  dragon: GiDragonHead,
  electric: GiElectric,
  fairy: GiFairyWand,
  fighting: GiPunch,
  fire: GiFire,
  flying: GiFeather,
  ghost: GiGhost,
  grass: GiGrass,
  ice: GiIceCube,
  normal: GiCircle,
  poison: GiPoison,
  psychic: GiPsychicWaves,
  rock: GiRock,
  steel: GiSteelwingEmblem,
  water: GiWaterDrop,
};

const TYPE_LABELS = {
  bug: 'Bug',
  dark: 'Dark',
  dragon: 'Dragon',
  electric: 'Electric',
  fairy: 'Fairy',
  fighting: 'Fighting',
  fire: 'Fire',
  flying: 'Flying',
  ghost: 'Ghost',
  grass: 'Grass',
  ice: 'Ice',
  normal: 'Normal',
  poison: 'Poison',
  psychic: 'Psychic',
  rock: 'Rock',
  steel: 'Steel',
  water: 'Water',
};

const getEnglishEntry = (entries = [], field) =>
  entries.find(entry => entry.language?.name === 'en')?.[field] || '';

export const TypeBadge = ({ type }) => {
  const Icon = TYPE_ICONS[type] || FiInfo;
  const label = TYPE_LABELS[type] || type || 'Unknown';

  return (
    <span className={`type-badge type-badge--${type || 'unknown'}`}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};

const ResourceDetail = ({ category, detail, loading, error }) => {
  if (loading) {
    return (
      <div className="resource-detail__status">
        <FiLoader aria-hidden="true" className="spin" /> Loading details…
      </div>
    );
  }

  if (error) {
    return <div className="resource-detail__status resource-detail__status--error">Unable to load these details.</div>;
  }

  if (!detail) return null;

  if (category === 'move') {
    return (
      <div className="resource-detail">
        <div className="resource-detail__heading">
          <h4>{detail.name.replaceAll('-', ' ')}</h4>
          <TypeBadge type={detail.type?.name} />
        </div>
        <div className="resource-detail__stats">
          <span>Power <strong>{detail.power ?? '—'}</strong></span>
          <span>Accuracy <strong>{detail.accuracy ?? '—'}%</strong></span>
          <span>PP <strong>{detail.pp ?? '—'}</strong></span>
          <span>Class <strong>{detail.damage_class?.name || '—'}</strong></span>
        </div>
        {getEnglishEntry(detail.effect_entries, 'short_effect') && (
          <p>{getEnglishEntry(detail.effect_entries, 'short_effect')}</p>
        )}
      </div>
    );
  }

  return (
    <div className="resource-detail">
      <div className="resource-detail__heading">
        <h4>{detail.name.replaceAll('-', ' ')}</h4>
        <span className="resource-detail__label">Ability</span>
      </div>
      {getEnglishEntry(detail.effect_entries, 'short_effect') && (
        <p>{getEnglishEntry(detail.effect_entries, 'short_effect')}</p>
      )}
    </div>
  );
};

export const PokemonDetails = ({ moves = [], abilities = [], onResourceSelect }) => {
  const [selectedKey, setSelectedKey] = useState(null);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const cache = useRef({});
  const activeRequest = useRef(null);

  const selectResource = async (resource, category) => {
    onResourceSelect?.();
    const key = `${category}:${resource.url}`;
    setSelectedKey(key);
    setError(false);
    activeRequest.current = key;

    if (cache.current[key]) {
      setDetail(cache.current[key]);
      return;
    }

    setDetail(null);
    setLoading(true);

    try {
      const response = await axios.get(resource.url);
      cache.current[key] = response.data;
      if (activeRequest.current === key) setDetail(response.data);
    } catch (requestError) {
      if (activeRequest.current === key) setError(true);
    } finally {
      if (activeRequest.current === key) setLoading(false);
    }
  };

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
            <div className="resource-list">
              {moves.map(({ move, version_group_details: versionDetails = [] }) => {
                const key = `move:${move.url}`;
                const methods = [...new Set(versionDetails.map(detailItem => detailItem.move_learn_method?.name).filter(Boolean))];
                return (
                  <button
                    className={`resource-list__item ${selectedKey === key ? 'resource-list__item--selected' : ''}`}
                    key={move.url}
                    onClick={() => selectResource(move, 'move')}
                    type="button"
                    aria-pressed={selectedKey === key}
                  >
                    <span>{move.name.replaceAll('-', ' ')}</span>
                    <small>{methods[0]?.replaceAll('-', ' ') || 'Details'}</small>
                    <FiChevronDown aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          ) : <p className="resource-section__empty">No moves available.</p>}
        </div>

        <div className="resource-section">
          <div className="resource-section__title">
            <FiInfo aria-hidden="true" />
            <h3>Abilities</h3>
            <span>{abilities.length}</span>
          </div>
          {abilities.length > 0 ? (
            <div className="resource-list resource-list--abilities">
              {abilities.map(({ ability, is_hidden: isHidden }) => {
                const key = `ability:${ability.url}`;
                return (
                  <button
                    className={`resource-list__item ${selectedKey === key ? 'resource-list__item--selected' : ''}`}
                    key={ability.url}
                    onClick={() => selectResource(ability, 'ability')}
                    type="button"
                    aria-pressed={selectedKey === key}
                  >
                    <span>{ability.name.replaceAll('-', ' ')}</span>
                    {isHidden && <small>Hidden</small>}
                    <FiChevronDown aria-hidden="true" />
                  </button>
                );
              })}
            </div>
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
