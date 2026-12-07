import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

test.describe('Users API Tests', () => {
  const baseUrl = process.env.API_BASE_URL || Routes.BASE_URL;

  test('GET - All users @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${baseUrl}${Routes.GET_ALL_USERS}`);
    expect(response.status(), 'Get all users status').toBe(200);
    const body = await response.json();
    expect(Array.isArray(body), 'Users must be an array').toBeTruthy();
    expect(body.length, 'User array must not be empty').toBeGreaterThan(0);
  });

  test('GET - User by ID @master @sanity @api', async ({ request }) => {
    const userId = 1;
    const route = Routes.GET_USER_BY_ID.replace('{id}', String(userId));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Get user status').toBe(200);
    const body = await response.json();
    expect(body.id, 'Returned user ID').toBe(userId);
  });

  test('GET - Users with limit @master @sanity @api', async ({ request }) => {
    const limit = 3;
    const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(limit));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Get limited users status').toBe(200);
    const body = await response.json();
    expect(Array.isArray(body), 'Limited users must be an array').toBeTruthy();
    expect(body.length, 'Returned user count').toBe(limit);
  });

  test('GET - Users ascending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Ascending users status').toBe(200);
    const body = await response.json();
    const ids = body.map((user: { id: number }) => user.id);
    expect(ids).toEqual([...ids].sort((a, b) => a - b));
  });

  test('GET - Users descending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Descending users status').toBe(200);
    const body = await response.json();
    const ids = body.map((user: { id: number }) => user.id);
    expect(ids).toEqual([...ids].sort((a, b) => b - a));
  });

  test('POST - Create user @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateUserPayload();
    const response = await request.post(`${baseUrl}${Routes.CREATE_USER}`, { data: payload });
    expect(response.status(), 'Create user status').toBe(201);
    const body = await response.json();
    expect(body.id, 'Created user ID').toBeTruthy();
  });

  test('PUT - Update user @master @regression @api', async ({ request }) => {
    const userId = 1;
    const payload = RandomDataUtil.generateUserUpdatePayload();
    const route = Routes.UPDATE_USER.replace('{id}', String(userId));
    const response = await request.put(`${baseUrl}${route}`, { data: payload });
    expect(response.status(), 'Update user status').toBe(200);
    const body = await response.json();
    expect(body.username).toBe(payload.username);
  });

  test('DELETE - User @master @regression @api', async ({ request }) => {
    const userId = 1;
    const route = Routes.DELETE_USER.replace('{id}', String(userId));
    const response = await request.delete(`${baseUrl}${route}`);
    expect(response.status(), 'Delete user status').toBe(200);
  });

  test('GET - User response schema @master @api', async ({ request }) => {
    const userId = 1;
    const route = Routes.GET_USER_BY_ID.replace('{id}', String(userId));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    const schema = DataProvider.readJson('./api/schemas/user_api_schema.json');
    const ajv = new Ajv();
    expect(ajv.validate(schema, body), `Schema errors: ${JSON.stringify(ajv.errors)}`).toBeTruthy();
  });
});
