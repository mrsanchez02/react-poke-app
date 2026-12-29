import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios');

const squirtleResponse = {
  data: {
    id: 7,
    name: 'squirtle',
    sprites: { front_default: 'https://example.com/squirtle.png' },
    stats: [
      { base_stat: 44, stat: { name: 'hp' } },
      { base_stat: 48, stat: { name: 'attack' } },
      { base_stat: 65, stat: { name: 'defense' } },
      { base_stat: 43, stat: { name: 'special-attack' } },
      { base_stat: 43, stat: { name: 'special-defense' } },
      { base_stat: 78, stat: { name: 'speed' } },
    ],
    types: [{ type: { name: 'water' } }],
  },
};

afterEach(() => jest.clearAllMocks());

test('searches for a Pokémon and displays its details', async () => {
  axios.get.mockResolvedValueOnce(squirtleResponse);
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'Squirtle' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(axios.get).toHaveBeenCalledWith(
    'https://pokeapi.co/api/v2/pokemon/squirtle',
    expect.objectContaining({ signal: expect.any(AbortSignal) }),
  );
  expect(await screen.findByRole('heading', { name: 'squirtle' })).toBeInTheDocument();
  expect(screen.getByText('water')).toBeInTheDocument();
  expect(screen.getByText('44')).toBeInTheDocument();
});

test('shows an error when the API request fails', async () => {
  axios.get.mockRejectedValueOnce(new Error('Not found'));
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'missingno' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  await waitFor(() => {
    expect(screen.getByText(/not found/i)).toBeInTheDocument();
  });
});

test('clears the previous Pokémon when a later search fails', async () => {
  axios.get
    .mockResolvedValueOnce(squirtleResponse)
    .mockRejectedValueOnce(new Error('Not found'));
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'squirtle' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));
  await screen.findByRole('heading', { name: 'squirtle' });

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'missingno' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  await screen.findByText(/not found/i);
  expect(screen.queryByRole('heading', { name: 'squirtle' })).not.toBeInTheDocument();
});

test('cancels the previous request when a new search starts', async () => {
  let resolveFirstRequest;
  let resolveSecondRequest;
  let firstRequestConfig;

  axios.get
    .mockImplementationOnce((url, config) => {
      firstRequestConfig = config;
      return new Promise(resolve => {
        resolveFirstRequest = resolve;
      });
    })
    .mockImplementationOnce(
      () =>
        new Promise(resolve => {
          resolveSecondRequest = resolve;
        }),
    );

  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'squirtle' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'pikachu' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(firstRequestConfig.signal.aborted).toBe(true);

  resolveFirstRequest(squirtleResponse);
  resolveSecondRequest({
    data: {
      ...squirtleResponse.data,
      name: 'pikachu',
    },
  });

  expect(await screen.findByRole('heading', { name: 'pikachu' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'squirtle' })).not.toBeInTheDocument();
});

test('does not show an error when a request is canceled', async () => {
  let rejectFirstRequest;
  let resolveSecondRequest;

  axios.get
    .mockImplementationOnce(
      () =>
        new Promise((resolve, reject) => {
          rejectFirstRequest = reject;
        }),
    )
    .mockImplementationOnce(
      () =>
        new Promise(resolve => {
          resolveSecondRequest = resolve;
        }),
    );

  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'squirtle' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'pikachu' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  rejectFirstRequest({ code: 'ERR_CANCELED' });
  resolveSecondRequest({
    data: {
      ...squirtleResponse.data,
      name: 'pikachu',
    },
  });

  expect(await screen.findByRole('heading', { name: 'pikachu' })).toBeInTheDocument();
  expect(screen.queryByText(/not found/i)).not.toBeInTheDocument();
});

test('shows a loading message while the request is pending', () => {
  axios.get.mockReturnValueOnce(new Promise(() => {}));
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: 'pikachu' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  expect(screen.getByText(/loading, please wait/i)).toBeInTheDocument();
});

test('uses official artwork when it is available', async () => {
  axios.get.mockResolvedValueOnce({
    data: {
      ...squirtleResponse.data,
      id: 1000,
      name: 'gholdengo',
      sprites: {
        front_default: 'https://example.com/1000-sprite.png',
        other: {
          'official-artwork': {
            front_default: 'https://example.com/1000-official-artwork.png',
          },
        },
      },
    },
  });
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText(/squirtle/i), {
    target: { value: '1000' },
  });
  fireEvent.click(screen.getByRole('button', { name: /search/i }));

  const image = await screen.findByRole('img', { name: 'gholdengo artwork' });
  expect(image).toHaveAttribute(
    'src',
    'https://example.com/1000-official-artwork.png',
  );
});
