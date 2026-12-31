import { fireEvent, render, screen } from '@testing-library/react';
import { Pokemon } from './Pokemon';

test('renders the selected Pokémon stats', () => {
  render(
    <Pokemon
      poke={{
        id: 25,
        name: 'pikachu',
        img: 'https://example.com/pikachu.png',
        type: 'electric',
        hp: 35,
        attack: 55,
        defense: 40,
        speed: 90,
      }}
    />,
  );

  expect(screen.getByRole('heading', { name: 'pikachu' })).toBeInTheDocument();
  expect(screen.getByText('#0025')).toBeInTheDocument();
  expect(screen.getByText('electric')).toBeInTheDocument();
  expect(screen.getByText('90')).toBeInTheDocument();
});

test('falls back to the local placeholder when the image fails', () => {
  render(
    <Pokemon
      poke={{
        id: 7,
        name: 'missing-image',
        img: 'https://example.com/missing.png',
        type: 'unknown',
        hp: 0,
        attack: 0,
        defense: 0,
        speed: 0,
      }}
    />,
  );

  const image = screen.getByRole('img', { name: 'missing-image artwork' });
  fireEvent.error(image);

  expect(image).toHaveAttribute('src', '/pokemon-placeholder.svg');
});
