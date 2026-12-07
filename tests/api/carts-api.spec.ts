import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

test.describe('Carts API Tests', () => {
  const baseUrl = process.env.API_BASE_URL || Routes.BASE_URL;

  test('GET - All carts @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${baseUrl}${Routes.GET_ALL_CARTS}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
    const cartId = 1;
    const route = Routes.GET_CART_BY_ID.replace('{id}', String(cartId));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(cartId);
  });

  test('GET - Carts by date range @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CARTS_BY_DATE_RANGE
      .replace('{startdate}', '2020-01-01')
      .replace('{enddate}', '2020-12-31');
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    for (const cart of body) {
      const date = new Date(cart.date);
      expect(date >= new Date('2020-01-01')).toBeTruthy();
      expect(date <= new Date('2020-12-31T23:59:59.999Z')).toBeTruthy();
    }
  });

  test('GET - User cart @master @sanity @api', async ({ request }) => {
    const userId = 1;
    const route = Routes.GET_USER_CART.replace('{userId}', String(userId));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    for (const cart of body) {
      expect(cart.userId).toBe(userId);
    }
  });

  test('GET - Carts with limit @master @sanity @api', async ({ request }) => {
    const limit = 3;
    const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(limit));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBe(limit);
  });

  test('GET - Carts ascending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    const ids = body.map((cart: { id: number }) => cart.id);
    expect(ids).toEqual([...ids].sort((a, b) => a - b));
  });

  test('GET - Carts descending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    const ids = body.map((cart: { id: number }) => cart.id);
    expect(ids).toEqual([...ids].sort((a, b) => b - a));
  });

  test('POST - Create cart @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateCartPayload(1);
    const response = await request.post(`${baseUrl}${Routes.CREATE_CART}`, { data: payload });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toBeTruthy();
    expect(body.userId).toBe(payload.userId);
  });

  test('PUT - Update cart @master @regression @api', async ({ request }) => {
    const cartId = 1;
    const payload = RandomDataUtil.generateUpdatedCartPayload(1);
    payload.products[0].quantity = 7;
    const route = Routes.UPDATE_CART.replace('{id}', String(cartId));
    const response = await request.put(`${baseUrl}${route}`, { data: payload });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(cartId);
    expect(body.products[0].quantity).toBe(payload.products[0].quantity);
  });

  test('DELETE - Cart @master @regression @api', async ({ request }) => {
    const cartId = 1;
    const route = Routes.DELETE_CART.replace('{id}', String(cartId));
    const response = await request.delete(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
  });

  test('GET - Cart response schema @master @api', async ({ request }) => {
    const cartId = 1;
    const route = Routes.GET_CART_BY_ID.replace('{id}', String(cartId));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    const schema = DataProvider.readJson('./api/schemas/cart_api_schema.json');
    const ajv = new Ajv();
    expect(ajv.validate(schema, body), `Schema errors: ${JSON.stringify(ajv.errors)}`).toBeTruthy();
  });
});
