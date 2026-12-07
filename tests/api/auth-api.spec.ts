import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('Authentication API Tests', () => {
  const baseUrl = process.env.API_BASE_URL || Routes.BASE_URL;

  test('POST - Successful login @master @sanity @api', async ({ request }) => {
    const response = await request.post(`${baseUrl}${Routes.AUTH_LOGIN}`, {
      data: {
        username: process.env.AUTH_USERNAME,
        password: process.env.AUTH_PASSWORD
      }
    });

    expect(response.status(), 'Successful login status').toBe(201);
    const body = await response.json();
    expect(typeof body.token, 'Token must be a string').toBe('string');
    expect(body.token.length, 'Token must not be empty').toBeGreaterThan(0);
  });

  test('POST - Invalid login @master @sanity @api', async ({ request }) => {
    const payload = RandomDataUtil.generateInvalidLoginPayload();
    const response = await request.post(`${baseUrl}${Routes.AUTH_LOGIN}`, { data: payload });

    expect(response.status(), 'Invalid login status').toBe(401);
    const body = await response.text();
    expect(body, 'Invalid login error message').toBe('username or password is incorrect');
  });
});
