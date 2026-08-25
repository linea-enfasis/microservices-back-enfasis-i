require('dotenv').config({ quiet: true });
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const PORT = process.env.PORT || 8000;
const CUSTOMERS_URL = process.env.CUSTOMERS_URL;
const PRODUCTS_URL = process.env.PRODUCTS_URL;
const SHOPPING_URL = process.env.SHOPPING_URL;

const app = express();

// El "cartero" reenvía cada ruta al piso (servicio) correcto.
// pathRewrite vuelve a pegar el prefijo que Express le saca automáticamente
// al montar con app.use('/customers', ...), para que el servicio destino
// reciba la ruta completa tal cual la espera (ej: /customers/login)
app.use('/customers', createProxyMiddleware({
    target: CUSTOMERS_URL,
    changeOrigin: true,
    pathRewrite: { '^/': '/customers/' }
}));

app.use('/products', createProxyMiddleware({
    target: PRODUCTS_URL,
    changeOrigin: true,
    pathRewrite: { '^/': '/products/' }
}));

app.use('/shopping', createProxyMiddleware({
    target: SHOPPING_URL,
    changeOrigin: true,
    pathRewrite: { '^/': '/shopping/' }
}));

app.get('/', (req, res) => {
    res.json({ message: 'API Gateway funcionando', services: ['customers', 'products', 'shopping'] });
});

app.listen(PORT, () => {
    console.log(`Gateway escuchando en el puerto ${PORT}`);
});
