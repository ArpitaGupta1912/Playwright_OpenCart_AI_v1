import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe.serial('FakeStore CRUD Workflows', () => {
  const baseUrl = process.env.API_BASE_URL || Routes.BASE_URL;

  test('Product CRUD workflow @master @workflow @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateProductPayload();
    const createResponse = await request.post(`${baseUrl}${Routes.CREATE_PRODUCT}`, { data: createPayload });
    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json();
    expect(created.id).toBeTruthy();

    const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
    const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(created.id));
    const updateResponse = await request.put(`${baseUrl}${updateRoute}`, { data: updatePayload });
    expect(updateResponse.status()).toBe(200);
    const updated = await updateResponse.json();
    expect(updated.id).toBe(created.id);
    expect(updated.title).toBe(updatePayload.title);

    const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(created.id));
    const deleteResponse = await request.delete(`${baseUrl}${deleteRoute}`);
    expect(deleteResponse.status()).toBe(200);
  });

  test('User CRUD workflow @master @workflow @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateUserPayload();
    const createResponse = await request.post(`${baseUrl}${Routes.CREATE_USER}`, { data: createPayload });
    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json();
    expect(created.id).toBeTruthy();

    const updatePayload = RandomDataUtil.generateUserUpdatePayload();
    const updateRoute = Routes.UPDATE_USER.replace('{id}', String(created.id));
    const updateResponse = await request.put(`${baseUrl}${updateRoute}`, { data: updatePayload });
    expect(updateResponse.status()).toBe(200);
    const updated = await updateResponse.json();
    expect(updated.username).toBe(updatePayload.username);

    const deleteRoute = Routes.DELETE_USER.replace('{id}', String(created.id));
    const deleteResponse = await request.delete(`${baseUrl}${deleteRoute}`);
    expect(deleteResponse.status()).toBe(200);
  });

  test('Cart CRUD workflow @master @workflow @api', async ({ request }) => {
    const createPayload = RandomDataUtil.generateCartPayload(1);
    const createResponse = await request.post(`${baseUrl}${Routes.CREATE_CART}`, { data: createPayload });
    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json();
    expect(created.id).toBeTruthy();
    expect(created.userId).toBe(createPayload.userId);

    const updatePayload = RandomDataUtil.generateUpdatedCartPayload(createPayload.userId);
    updatePayload.products[0].quantity = 9;
    const updateRoute = Routes.UPDATE_CART.replace('{id}', String(created.id));
    const updateResponse = await request.put(`${baseUrl}${updateRoute}`, { data: updatePayload });
    expect(updateResponse.status()).toBe(200);
    const updated = await updateResponse.json();
    expect(updated.id).toBe(created.id);
    expect(updated.products[0].quantity).toBe(updatePayload.products[0].quantity);

    const deleteRoute = Routes.DELETE_CART.replace('{id}', String(created.id));
    const deleteResponse = await request.delete(`${baseUrl}${deleteRoute}`);
    expect(deleteResponse.status()).toBe(200);
  });
});
