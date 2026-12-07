import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import Ajv from 'ajv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

test.describe('Products API Tests', () => {
  const baseUrl = process.env.API_BASE_URL || Routes.BASE_URL;

  test('GET - All products @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${baseUrl}${Routes.GET_ALL_PRODUCTS}`);
    expect(response.status(), 'Get all products status').toBe(200);
    const body = await response.json();
    expect(Array.isArray(body), 'Response must be an array').toBeTruthy();
    expect(body.length, 'Product array must not be empty').toBeGreaterThan(0);
    for (const product of body) {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('title');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('category');
      expect(product).toHaveProperty('image');
    }
  });

  test('GET - Product by ID @master @sanity @api', async ({ request }) => {
    const productId = 1;
    const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(productId));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Get product status').toBe(200);
    const body = await response.json();
    expect(body.id, 'Returned product ID').toBe(productId);
    expect(body.title).toBeTruthy();
    expect(typeof body.price).toBe('number');
    expect(body.category).toBeTruthy();
    expect(body.image).toBeTruthy();
  });

  test('GET - Products with limit @master @sanity @api', async ({ request }) => {
    const limit = 3;
    const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(limit));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Get limited products status').toBe(200);
    const body = await response.json();
    expect(Array.isArray(body), 'Limited response must be an array').toBeTruthy();
    expect(body.length, 'Returned product count').toBe(limit);
  });

  test('GET - Products ascending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Ascending sort status').toBe(200);
    const body = await response.json();
    const ids = body.map((product: { id: number }) => product.id);
    expect(ids, 'Ascending product IDs').toEqual([...ids].sort((a, b) => a - b));
  });

  test('GET - Products descending @master @sanity @api', async ({ request }) => {
    const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Descending sort status').toBe(200);
    const body = await response.json();
    const ids = body.map((product: { id: number }) => product.id);
    expect(ids, 'Descending product IDs').toEqual([...ids].sort((a, b) => b - a));
  });

  test('GET - All categories @master @sanity @api', async ({ request }) => {
    const response = await request.get(`${baseUrl}${Routes.GET_ALL_CATEGORIES}`);
    expect(response.status(), 'Get categories status').toBe(200);
    const body = await response.json();
    expect(Array.isArray(body), 'Categories must be an array').toBeTruthy();
    expect(body.length, 'Category list must not be empty').toBeGreaterThan(0);
  });

  test('GET - Products by category @master @sanity @api', async ({ request }) => {
    const category = 'electronics';
    const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', category);
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status(), 'Get category products status').toBe(200);
    const body = await response.json();
    expect(Array.isArray(body), 'Category response must be an array').toBeTruthy();
    for (const product of body) {
      expect(product.category, 'Returned product category').toBe(category);
    }
  });

  test('POST - Create product @master @regression @api', async ({ request }) => {
    const payload = RandomDataUtil.generateProductPayload();
    const response = await request.post(`${baseUrl}${Routes.CREATE_PRODUCT}`, { data: payload });
    expect(response.status(), 'Create product status').toBe(201);
    const body = await response.json();
    expect(body.id, 'Created product ID').toBeTruthy();
    expect(body.title).toBe(payload.title);
    expect(body.price).toBe(payload.price);
  });

  test('PUT - Update product @master @regression @api', async ({ request }) => {
    const productId = 1;
    const payload = RandomDataUtil.generateUpdatedProductPayload();
    const route = Routes.UPDATE_PRODUCT.replace('{id}', String(productId));
    const response = await request.put(`${baseUrl}${route}`, { data: payload });
    expect(response.status(), 'Update product status').toBe(200);
    const body = await response.json();
    expect(body.id, 'Updated product ID').toBe(productId);
    expect(body.title).toBe(payload.title);
  });

  test('DELETE - Product @master @regression @api', async ({ request }) => {
    const productId = 1;
    const route = Routes.DELETE_PRODUCT.replace('{id}', String(productId));
    const response = await request.delete(`${baseUrl}${route}`);
    expect(response.status(), 'Delete product status').toBe(200);
  });

  test('GET - Product response schema @master @api', async ({ request }) => {
    const productId = 1;
    const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(productId));
    const response = await request.get(`${baseUrl}${route}`);
    expect(response.status()).toBe(200);
    const body = await response.json();
    const schema = DataProvider.readJson('./api/schemas/product_api_schema.json');
    const ajv = new Ajv();
    expect(ajv.validate(schema, body), `Schema errors: ${JSON.stringify(ajv.errors)}`).toBeTruthy();
  });
});
