import {
  GiBugNet, GiCircle, GiDragonHead, GiElectric, GiFairyWand, GiFeather,
  GiFire, GiGhost, GiGrass, GiIceCube, GiMoon, GiPoison, GiPsychicWaves,
  GiPunch, GiRock, GiSteelwingEmblem, GiWaterDrop,
} from 'react-icons/gi';
import { FiInfo } from 'react-icons/fi';

const TYPE_ICONS = {
  bug: GiBugNet, dark: GiMoon, dragon: GiDragonHead, electric: GiElectric,
  fairy: GiFairyWand, fighting: GiPunch, fire: GiFire, flying: GiFeather,
  ghost: GiGhost, grass: GiGrass, ice: GiIceCube, normal: GiCircle,
  poison: GiPoison, psychic: GiPsychicWaves, rock: GiRock,
  steel: GiSteelwingEmblem, water: GiWaterDrop,
};

const TYPE_LABELS = {
  bug: 'Bug', dark: 'Dark', dragon: 'Dragon', electric: 'Electric',
  fairy: 'Fairy', fighting: 'Fighting', fire: 'Fire', flying: 'Flying',
  ghost: 'Ghost', grass: 'Grass', ice: 'Ice', normal: 'Normal',
  poison: 'Poison', psychic: 'Psychic', rock: 'Rock', steel: 'Steel',
  water: 'Water',
};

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
