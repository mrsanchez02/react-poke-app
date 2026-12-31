const { test, expect } = require('@playwright/test');

const squirtleResponse = {
  id: 7,
  name: 'squirtle',
  sprites: { front_default: 'https://example.com/squirtle.png' },
  stats: [
    { base_stat: 44 },
    { base_stat: 48 },
    { base_stat: 65 },
    { base_stat: 43 },
    { base_stat: 43 },
  ],
  types: [{ type: { name: 'water' } }],
  moves: [
    {
      move: { name: 'water-gun', url: 'https://pokeapi.co/api/v2/move/water-gun' },
      version_group_details: [],
    },
  ],
  abilities: [
    {
      ability: { name: 'torrent', url: 'https://pokeapi.co/api/v2/ability/67/' },
      is_hidden: false,
    },
  ],
};

async function mockPokemonApi(page, response, status = 200) {
  await page.route('https://pokeapi.co/api/v2/pokemon/**', route =>
    route.fulfill({ status, json: response }),
  );
  await page.route('https://pokeapi.co/api/v2/move/**', route =>
    route.fulfill({
      json: {
        name: 'water-gun',
        type: { name: 'water' },
        power: 40,
        accuracy: 100,
        pp: 25,
        damage_class: { name: 'special' },
        effect_entries: [{ language: { name: 'en' }, short_effect: 'Damages the target.' }],
      },
    }),
  );
  await page.route('https://pokeapi.co/api/v2/ability/**', route =>
    route.fulfill({
      json: {
        name: 'torrent',
        effect_entries: [{ language: { name: 'en' }, short_effect: 'Powers up Water-type moves.' }],
      },
    }),
  );
}

test('searches by Pokémon name and displays the result', async ({ page }) => {
  await mockPokemonApi(page, squirtleResponse);
  await page.goto('/');

  await page.getByPlaceholder(/squirtle/i).fill('Squirtle');
  await page.getByRole('button', { name: /search/i }).click();

  await expect(page.getByRole('heading', { name: 'squirtle' })).toBeVisible();
  await expect(page.getByText('Type: water', { exact: true })).toBeVisible();
});

test('loads move details and its type badge', async ({ page }) => {
  await mockPokemonApi(page, squirtleResponse);
  await page.goto('/');

  await page.getByPlaceholder(/squirtle/i).fill('Squirtle');
  await page.getByRole('button', { name: /search/i }).click();
  await page.getByRole('button', { name: /water gun/i }).click();

  await expect(page.getByText('Water', { exact: true })).toBeVisible();
  await expect(page.getByText('40', { exact: true })).toBeVisible();
});

test('shows a floating button to return to the search header', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 400 });
  await mockPokemonApi(page, squirtleResponse);
  await page.goto('/');

  await page.getByPlaceholder(/squirtle/i).fill('Squirtle');
  await page.getByRole('button', { name: /search/i }).click();
  await page.getByRole('button', { name: /water gun/i }).click();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

  const backToSearch = page.getByRole('button', { name: 'Volver al buscador' });
  await expect(backToSearch).toBeVisible();
  await backToSearch.click();
  await expect(page.getByRole('heading', { name: 'PokeSearch' })).toBeInViewport();
});

test('shows an error for a missing Pokémon', async ({ page }) => {
  await mockPokemonApi(page, { message: 'Not Found' }, 404);
  await page.goto('/');

  await page.getByPlaceholder(/squirtle/i).fill('missingno');
  await page.getByRole('button', { name: /search/i }).click();

  await expect(page.getByText(/not found/i)).toBeVisible();
});

test('shows the shared empty-state copy before a search', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByText('Start your search to reveal a Pokémon.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
});
