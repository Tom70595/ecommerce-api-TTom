const request = require('supertest');
const app = require('../app');
const mongoose = require('mongoose');

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Product API', () => {
  it('should create a new product', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ name: 'Test Laptop', price: 999, stock: 5 });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.name).toBe('Test Laptop');
  });

  it('should get all products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});

describe('Order API', () => {
  it('should create an order', async () => {
    // First get a product to use in the order
    const productRes = await request(app).get('/api/products');
    let productId = productRes.body.data[0]?._id;
    if (!productId) {
      const newProduct = await request(app)
        .post('/api/products')
        .send({ name: 'Demo', price: 50, stock: 10 });
      productId = newProduct.body.data._id;
    }
    const res = await request(app)
      .post('/api/orders')
      .send({ items: [{ productId, quantity: 2 }] });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.items.length).toBeGreaterThan(0);
  });
});