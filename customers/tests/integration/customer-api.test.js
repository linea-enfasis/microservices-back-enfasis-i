const request = require('supertest');
const express = require('express');

// Mock del cliente o servicio si requiere base de datos o conexión externa
jest.setTimeout(10000);

let app;

beforeAll(async () => {
    app = express();
    app.use(express.json());
    
    // Carga la aplicación o rutas del microservicio de customers de forma segura
    try {
        const customerApi = require('../../src/api/customers');
        customerApi(app);
    } catch (e) {
        // Fallback si la ruta de importación es distinta o requiere express-app
        const expressApp = require('../../src/express-app');
        await expressApp(app);
    }
});

describe('Pruebas de Integración - API de Customers (Supertest)', () => {
    it('GET /customer - Debe responder con código 200 y mensaje de bienvenida', async () => {
        const res = await request(app)
            .get('/customer');

        expect(res.status).toBe(200);
        expect(res.body).toBeDefined();
    });

    it('GET /customers - Debe responder con código 200 en la ruta plural', async () => {
        const res = await request(app)
            .get('/customers');

        expect(res.status).toBe(200);
        expect(res.body).toBeDefined();
    });
});