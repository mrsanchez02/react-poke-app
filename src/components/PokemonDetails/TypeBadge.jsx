import {
  DEFAULT_TYPE_ICON,
  DEFAULT_TYPE_LABEL,
  POKEMON_TYPE_ICONS,
  POKEMON_TYPE_LABELS,
} from '../../constants/pokemonTypes';

export const TypeBadge = ({ type }) => {
  const Icon = POKEMON_TYPE_ICONS[type] || DEFAULT_TYPE_ICON;
  const label = POKEMON_TYPE_LABELS[type] || type || DEFAULT_TYPE_LABEL;

  return (
    <span className={`type-badge type-badge--${type || 'unknown'}`}>
      <Icon aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
