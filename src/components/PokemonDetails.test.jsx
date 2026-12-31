import { fireEvent, render, screen, waitFor } from '@testing-library/react';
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

test('renders empty states when no moves or abilities are available', () => {
  render(<PokemonDetails />);

  expect(screen.getByText('No moves available.')).toBeInTheDocument();
  expect(screen.getByText('No abilities available.')).toBeInTheDocument();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

test('shows an error when a resource detail cannot be loaded', async () => {
  axios.get.mockRejectedValueOnce(new Error('Network error'));

  render(<PokemonDetails {...resources} />);
  fireEvent.click(screen.getByRole('button', { name: /flamethrower/i }));

  expect(await screen.findByText('Unable to load these details.')).toBeInTheDocument();
});

test('does not render a description when no English entry exists', async () => {
  axios.get.mockResolvedValueOnce({
    data: {
      name: 'flamethrower',
      type: { name: 'fire' },
      effect_entries: [{ language: { name: 'es' }, short_effect: 'Quema al objetivo.' }],
    },
  });

  render(<PokemonDetails {...resources} />);
  fireEvent.click(screen.getByRole('button', { name: /flamethrower/i }));

  await screen.findByRole('heading', { name: 'flamethrower' });
  expect(screen.queryByText('Quema al objetivo.')).not.toBeInTheDocument();
});

test('reuses a loaded resource from cache', async () => {
  axios.get.mockResolvedValueOnce({
    data: {
      name: 'flamethrower',
      type: { name: 'fire' },
      effect_entries: [],
    },
  });

  render(<PokemonDetails {...resources} />);
  const move = screen.getByRole('button', { name: /flamethrower/i });

  fireEvent.click(move);
  await screen.findByRole('heading', { name: 'flamethrower' });
  fireEvent.click(move);

  await waitFor(() => expect(axios.get).toHaveBeenCalledTimes(1));
});
