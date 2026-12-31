import { FiLoader } from 'react-icons/fi';
import { TypeBadge } from './TypeBadge';

const getEnglishEntry = (entries = [], field) =>
  entries.find(entry => entry.language?.name === 'en')?.[field] || '';

export const ResourceDetail = ({ category, detail, loading, error }) => {
  if (loading) {
    return (
      <div className="resource-detail__status">
        <FiLoader aria-hidden="true" className="spin" /> Loading details…
      </div>
    );
  }

  if (error) {
    return (
      <div className="resource-detail__status resource-detail__status--error">
        Unable to load these details.
      </div>
    );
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
