const crypto = require('crypto');
if (!globalThis.crypto) globalThis.crypto = crypto;
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8003;
const DB_URL = process.env.DB_URL;

app.use(cors());
app.use(express.json());

// Modelo de Órdenes de Compra (Ropa Deportiva)
const OrderSchema = new mongoose.Schema({
    orderId: { type: String, required: true },
    customerId: { type: String, default: 'cliente_123' },
    amount: { type: Number, required: true },
    status: { type: String, default: 'CONFIRMED' },
    items: [{
        product: {
            _id: String,
            name: String,
            price: Number,
            size: String
        },
        unit: { type: Number, default: 1 }
    }]
}, { timestamps: true });

const OrderModel = mongoose.models.order || mongoose.model('order', OrderSchema);

// Carrito temporal en memoria por sesión
let activeCart = [];

// Rutas del servicio de compras
app.get(['/', '/shopping'], (req, res) => {
    res.json({ message: 'Shopping service is up and running!' });
});

// Obtener contenido del carrito
app.get(['/cart', '/shopping/cart'], (req, res) => {
    const total = activeCart.reduce((sum, item) => sum + (item.product.price * (item.unit || 1)), 0);
    res.json({ cart: activeCart, total });
});

// Agregar producto al carrito
app.post(['/cart', '/shopping/cart'], (req, res) => {
    const { product, unit } = req.body;
    if (!product || !product.name || !product.price) {
        return res.status(400).json({ error: 'Producto no válido para el carrito' });
    }
    const item = { product, unit: unit || 1 };
    activeCart.push(item);
    res.status(201).json({ message: 'Producto deportivo agregado al carrito', item });
});

// Crear orden de compra
app.post(['/order', '/shopping/order'], async (req, res, next) => {
    try {
        const { items, customerId } = req.body;
        const orderItems = items && items.length > 0 ? items : activeCart;
        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({ error: 'El carrito o lista de compra está vacío' });
        }

        const amount = orderItems.reduce((acc, curr) => acc + (curr.product.price * (curr.unit || 1)), 0);
        const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

        const newOrder = await OrderModel.create({
            orderId,
            customerId: customerId || 'cliente_123',
            amount,
            status: 'CONFIRMED',
            items: orderItems
        });

        // Limpiar carrito tras completar orden
        activeCart = [];

        return res.status(201).json({ message: 'Orden generada exitosamente', order: newOrder });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

// Listar órdenes registradas
app.get(['/orders', '/shopping/orders'], async (req, res) => {
    try {
        const orders = await OrderModel.find().sort({ createdAt: -1 });
        res.json({ orders });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const StartServer = async () => {
    try {
        if (!DB_URL) {
            throw new Error("Environment variable DB_URL is required");
        }
        await mongoose.connect(DB_URL);
        console.log('Database connected');

        app.listen(PORT, () => {
            console.log(`Shopping service is listening to port ${PORT}`);
        });
    } catch (error) {
        console.log('Error ============');
        console.log(error);
        process.exit(1);
    }
};

if (require.main === module) {
    StartServer();
}

module.exports = { app, OrderModel };

