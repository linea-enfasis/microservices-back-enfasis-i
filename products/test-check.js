const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 8002;
// Usamos la misma variable de entorno o la URL local de docker
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://c-products-db:27017/products';

app.get('/test', (req, res) => {
    res.json({ status: 'OK', message: 'El servidor responde perfectamente' });
});

app.listen(PORT, async () => {
    console.log(`[TEST] Servidor escuchando en puerto ${PORT}`);
    try {
        console.log(`[TEST] Intentando conectar a MongoDB en: ${MONGO_URI}`);
        await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 3000 });
        console.log('[TEST] ¡Conexión a MongoDB exitosa!');
    } catch (err) {
        console.error('[TEST] Error al conectar a MongoDB:', err.message);
    }
});