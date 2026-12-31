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

import { FiInfo } from 'react-icons/fi';

export const POKEMON_TYPE_ICONS = {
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

export const POKEMON_TYPE_LABELS = {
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

export const DEFAULT_TYPE_ICON = FiInfo;
export const DEFAULT_TYPE_LABEL = 'Unknown';
