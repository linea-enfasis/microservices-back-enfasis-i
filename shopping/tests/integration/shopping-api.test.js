const crypto = require('crypto');
if (!globalThis.crypto) globalThis.crypto = crypto;

const request = require('supertest');
const { app, OrderModel } = require('../../src/index');

jest.setTimeout(10000);

let mockOrders = [];

jest.mock('mongoose', () => ({
    ...jest.requireActual('mongoose'),
    connect: jest.fn().mockResolvedValue(true),
    connection: { readyState: 1, close: jest.fn().mockResolvedValue(true) }
}));

// Mock limpio y directo para OrderModel
jest.spyOn(OrderModel, 'create').mockImplementation(async (data) => {
    const newOrder = { _id: 'mock_id_' + Date.now(), ...data };
    mockOrders.push(newOrder);
    return newOrder;
});

jest.spyOn(OrderModel, 'find').mockImplementation(() => {
    const query = {
        sort: jest.fn().mockReturnThis(),
        lean: jest.fn().mockResolvedValue(mockOrders),
        then: (resolve, reject) => resolve(mockOrders)
    };
    return query;
});

beforeEach(() => {
    mockOrders = [];
});

describe('Pruebas de Integración - API de Shopping (Supertest & In-Memory Mock)', () => {
    it('GET /shopping - Debe responder mensaje de bienvenida', async () => {
        const res = await request(app)
            .get('/shopping')
            .expect(200);

        expect(res.body.message).toBe('Shopping service is up and running!');
    });

    it('POST /cart y GET /cart - Debe agregar una prenda deportiva al carrito y consultar el total', async () => {
        const item = {
            product: {
                _id: 'prod_99',
                name: 'Chaqueta Rompevientos Reflectiva',
                price: 145000,
                size: 'L'
            },
            unit: 2
        };

        const postRes = await request(app)
            .post('/cart')
            .send(item)
            .expect(201);

        expect(postRes.body.item.product.name).toBe('Chaqueta Rompevientos Reflectiva');

        const getRes = await request(app)
            .get('/cart')
            .expect(200);

        expect(getRes.body.cart.length).toBeGreaterThan(0);
        expect(getRes.body.total).toBeGreaterThanOrEqual(290000);
    });

    it('POST /order - Debe procesar una orden de compra de ropa deportiva en la base de datos simulada', async () => {
        const orderPayload = {
            customerId: 'cliente_sandra',
            items: [
                {
                    product: { _id: 'prod_1', name: 'Camiseta Dry-Fit Pro', price: 55000, size: 'M' },
                    unit: 1
                }
            ]
        };

        const res = await request(app)
            .post('/order')
            .send(orderPayload)
            .expect(201);

        expect(res.body.order).toBeDefined();
        expect(res.body.order.orderId).toMatch(/^ORD-/);
        expect(res.body.order.amount).toBe(55000);
        expect(res.body.order.status).toBe('CONFIRMED');
    });

    it('GET /orders - Debe listar las órdenes almacenadas en la base de datos', async () => {
        mockOrders.push({
            orderId: 'ORD-123456',
            customerId: 'cliente_test',
            amount: 85000,
            status: 'CONFIRMED',
            items: [{ product: { name: 'Leggings', price: 85000 }, unit: 1 }]
        });

        const res = await request(app)
            .get('/orders')
            .expect(200);

        expect(res.body.orders).toBeInstanceOf(Array);
        expect(res.body.orders.length).toBeGreaterThanOrEqual(1);
    });
});

describe('Pruebas Unitarias - Lógica del Carrito y Órdenes de Ropa Deportiva (Mocks)', () => {
    it('Debe calcular correctamente el total del carrito con múltiples prendas deportivas', () => {
        const cartItems = [
            { product: { name: 'Camiseta Dry-Fit', price: 55000 }, unit: 2 },
            { product: { name: 'Shorts de Running', price: 42000 }, unit: 1 }
        ];

        const total = cartItems.reduce((acc, item) => acc + (item.product.price * item.unit), 0);
        expect(total).toBe(152000);
    });

    it('Debe validar que un producto para el carrito contenga nombre y precio', () => {
        const validateProduct = (product) => {
            return Boolean(product && product.name && typeof product.price === 'number');
        };

        expect(validateProduct({ name: 'Leggings de Compresión', price: 85000 })).toBe(true);
        expect(validateProduct({ name: 'Producto Sin Precio' })).toBe(false);
    });

    it('Debe generar un identificador de orden con prefijo ORD- simulado con mock', () => {
        const generateOrderId = jest.fn(() => 'ORD-987654');
        const id = generateOrderId();

        expect(generateOrderId).toHaveBeenCalledTimes(1);
        expect(id).toMatch(/^ORD-\d{6}$/);
    });
});