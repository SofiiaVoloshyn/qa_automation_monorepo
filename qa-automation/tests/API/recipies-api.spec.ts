import { expect, test } from '@playwright/test';

test.use({ baseURL: 'http://localhost:4040/api/' });

test('GET /recipes returns a list of recipes', async ({ request }) => {
  const response = await request.get('recipes');

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body.data.data)).toBe(true);
  expect(body.data.data.length).toBeGreaterThan(0);
});
