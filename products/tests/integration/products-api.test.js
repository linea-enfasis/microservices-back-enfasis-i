const crypto = require('crypto');
if (!globalThis.crypto) globalThis.crypto = crypto;

const request = require('supertest');
const express = require('express');
const expressApp = require('../../src/express-app');

jest.setTimeout(10000);

let mockProducts = [];
let app;

// Mock constructor de ProductModel compatible con Mongoose (new ProductModel() y .save())
jest.mock('../../src/database/models', () => {
    function MockProductModel(data) {
        this._id = 'mock_prod_' + Date.now();
        Object.assign(this, data);
        this.save = jest.fn().mockImplementation(async () => {
            mockProducts.push(this);
            return this;
        });
    }

    MockProductModel.create = jest.fn(async (data) => {
        const newProduct = { _id: 'mock_prod_' + Date.now(), ...data };
        mockProducts.push(newProduct);
        return newProduct;
    });

    MockProductModel.find = jest.fn((queryFilter = {}) => {
        let results = [...mockProducts];
        if (queryFilter.type) {
            results = results.filter(p => p.type === queryFilter.type);
        }
        if (queryFilter.category) {
            results = results.filter(p => p.category === queryFilter.category);
        }
        return {
            sort: jest.fn().mockReturnThis(),
            lean: jest.fn().mockResolvedValue(results),
            then: (resolve) => resolve(results)
        };
    });

    MockProductModel.findById = jest.fn((id) => {
        const product = mockProducts.find(p => p._id.toString() === id.toString()) || null;
        return {
            lean: jest.fn().mockResolvedValue(product),
            then: (resolve) => resolve(product)
        };
    });

    MockProductModel.deleteMany = jest.fn(async () => {
        mockProducts = [];
        return true;
    });

    return { ProductModel: MockProductModel };
});

jest.mock('mongoose', () => ({
    ...jest.requireActual('mongoose'),
    connect: jest.fn().mockResolvedValue(true),
    connection: { readyState: 1, close: jest.fn().mockResolvedValue(true) }
}));

beforeAll(async () => {
    app = express();
    await expressApp(app);
});

beforeEach(async () => {
    mockProducts = [];
    jest.clearAllMocks();
});

describe('Pruebas de Integración - API de Productos (Supertest & In-Memory Mock)', () => {
    it('POST /products/create - Debe crear un nuevo artículo de ropa deportiva y retornar 201', async () => {
        const payload = {
            name: 'Camiseta Dry-Fit Running Pro',
            desc: 'Camiseta técnica de alta transpirabilidad',
            type: 'ropa deportiva',
            category: 'Camisetas',
            price: 55000,
            unit: 25,
            size: 'M',
            available: true
        };

        const res = await request(app)
            .post('/products/create')
            .send(payload)
            .expect(201);

        expect(res.body).toBeDefined();
        expect(res.body.name).toBe('Camiseta Dry-Fit Running Pro');
        expect(res.body.price).toBe(55000);
        expect(res.body._id).toBeDefined();
    });

    it('GET /products - Debe listar los productos disponibles con código 200', async () => {
        mockProducts.push({
            _id: 'mock_prod_1',
            name: 'Sudadera Training Hoodie',
            desc: 'Capucha y bolsillo canguro para entrenamiento',
            type: 'ropa deportiva',
            category: 'Buzos',
            price: 110000,
            unit: 10,
            size: 'L',
            available: true
        });

        const res = await request(app)
            .get('/products')
            .expect(200);

        expect(res.body).toBeDefined();
        const productsList = res.body.products || res.body;
        expect(productsList).toBeInstanceOf(Array);
        expect(productsList.length).toBeGreaterThan(0);
        expect(productsList[0].name).toBe('Sudadera Training Hoodie');
    });

    it('GET /products/category/:type - Debe filtrar productos deportivos por categoría', async () => {
        mockProducts.push({
            _id: 'mock_prod_2',
            name: 'Leggings de Compresión High-Waist',
            desc: 'Leggings sin costuras para yoga y crossfit',
            type: 'leggings',
            category: 'leggings',
            price: 85000,
            unit: 15,
            size: 'S',
            available: true
        });

        const res = await request(app)
            .get('/products/category/leggings')
            .expect(200);

        const data = res.body.products || res.body;
        expect(data).toBeInstanceOf(Array);
        expect(data.length).toBe(1);
        expect(data[0].name).toBe('Leggings de Compresión High-Waist');
    });

    it('GET /products/:id - Debe retornar el detalle de un producto existente', async () => {
        const mockProd = {
            _id: 'mock_prod_3',
            name: 'Shorts de Maratón Ultraligeros',
            desc: 'Shorts de secado rápido con forro interior',
            type: 'shorts',
            category: 'shorts',
            price: 48000,
            unit: 20,
            size: 'M',
            available: true
        };
        mockProducts.push(mockProd);

        const res = await request(app)
            .get(`/products/${mockProd._id}`)
            .expect(200);

        expect(res.body).toBeDefined();
        expect(res.body._id).toBe(mockProd._id);
        expect(res.body.name).toBe('Shorts de Maratón Ultraligeros');
    });
});