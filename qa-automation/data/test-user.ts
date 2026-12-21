import type { TestUser } from '../types/fixtures';

export const DEFAULT_USER: TestUser = {
  email: process.env.TEST_EMAIL ?? 'goit@gmail.com',
  password: process.env.TEST_PASSWORD ?? 'Foodies2025!',
};
