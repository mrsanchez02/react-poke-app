import { fireEvent, render, screen } from '@testing-library/react';
import axios from 'axios';
import { PokemonDetails } from './PokemonDetails/PokemonDetails';

jest.mock('axios');

const resources = {
  moves: [
    {
      move: { name: 'flamethrower', url: 'https://pokeapi.co/api/v2/move/53/' },
      version_group_details: [],
    },
  ],
  abilities: [
    {
      ability: { name: 'blaze', url: 'https://pokeapi.co/api/v2/ability/66/' },
      is_hidden: false,
    },
  ],
};

afterEach(() => jest.clearAllMocks());

test('loads and displays move details with its type icon', async () => {
  axios.get.mockResolvedValueOnce({
    data: {
      name: 'flamethrower',
      type: { name: 'fire' },
      power: 90,
      accuracy: 100,
      pp: 15,
      damage_class: { name: 'special' },
      effect_entries: [{ language: { name: 'en' }, short_effect: 'Burns the target.' }],
    },
  });

  const onResourceSelect = jest.fn();
  render(<PokemonDetails {...resources} onResourceSelect={onResourceSelect} />);
  fireEvent.click(screen.getByRole('button', { name: /flamethrower/i }));

  expect(onResourceSelect).toHaveBeenCalledTimes(1);
  expect(await screen.findByText('Fire')).toBeInTheDocument();
  expect(screen.getByText('90')).toBeInTheDocument();
  expect(screen.getByText('Burns the target.')).toBeInTheDocument();
  expect(axios.get).toHaveBeenCalledWith('https://pokeapi.co/api/v2/move/53/');
});

test('loads and displays an ability description', async () => {
  axios.get.mockResolvedValueOnce({
    data: {
      name: 'blaze',
      effect_entries: [{ language: { name: 'en' }, short_effect: 'Powers up Fire-type moves.' }],
    },
  });

  render(<PokemonDetails {...resources} />);
  fireEvent.click(screen.getByRole('button', { name: /blaze/i }));

  expect(await screen.findByText('Powers up Fire-type moves.')).toBeInTheDocument();
  expect(screen.getByText('Ability')).toBeInTheDocument();
});
