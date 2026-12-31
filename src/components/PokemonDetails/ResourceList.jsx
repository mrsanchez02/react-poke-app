import { FiChevronDown } from 'react-icons/fi';

export const ResourceList = ({
  category,
  resources,
  selectedKey,
  onResourceSelect,
}) => (
  <div className={`resource-list${category === 'ability' ? ' resource-list--abilities' : ''}`}>
    {resources.map(resource => {
      const item = category === 'move' ? resource.move : resource.ability;
      const key = `${category}:${item.url}`;
      const methods = category === 'move'
        ? [
            ...new Set(
              (resource.version_group_details || [])
                .map(detail => detail.move_learn_method?.name)
                .filter(Boolean),
            ),
          ]
        : [];

      return (
        <button
          className={`resource-list__item ${selectedKey === key ? 'resource-list__item--selected' : ''}`}
          key={item.url}
          onClick={() => onResourceSelect(item, category)}
          type="button"
          aria-pressed={selectedKey === key}
        >
          <span>{item.name.replaceAll('-', ' ')}</span>
          {category === 'move' && (
            <small>{methods[0]?.replaceAll('-', ' ') || 'Details'}</small>
          )}
          {category === 'ability' && resource.is_hidden && <small>Hidden</small>}
          <FiChevronDown aria-hidden="true" />
        </button>
      );
    })}
  </div>
);
