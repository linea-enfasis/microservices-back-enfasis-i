const ProductsService = require('../services/products-service');
const UserAuth = require('./middlewares/auth');

module.exports = (app) => {
    const service = new ProductsService();

    // POST: Crear producto (soporta /create, /product/create, /products/create, /products/product/create)
    app.post(['/create', '/product/create', '/products/create', '/products/product/create'], async (req, res, next) => {
        try {
            const { name, desc, description, type, category, unit, price, available, suplier, banner, size } = req.body;
            const result = await service.CreateProduct({
                name,
                desc: desc || description,
                description: description || desc,
                type: type || category || 'general',
                category: category || type || 'general',
                unit: unit || 1,
                price: Number(price),
                available: available !== undefined ? available : true,
                suplier,
                banner: banner || '',
                size
            });
            const responseData = result && result.data !== undefined ? result.data : result;
            return res.status(201).json(responseData);
        } catch (err) {
            next(err);
        }
    });

    // GET: Obtener productos por categoría
    app.get(['/category/:type', '/products/category/:type'], async (req, res, next) => {
        const type = req.params.type;
        try {
            const result = await service.GetProductsByCategory(type);
            const responseData = result && result.data !== undefined ? result.data : result;
            return res.status(200).json(responseData);
        } catch (err) {
            next(err);
        }
    });

    // POST: Obtener productos por lista de IDs
    app.post(['/ids', '/products/ids'], async (req, res, next) => {
        try {
            const { ids } = req.body;
            const result = await service.GetSelectedProducts(ids || []);
            const responseData = result && result.data !== undefined ? result.data : result;
            return res.status(200).json(responseData);
        } catch (err) {
            next(err);
        }
    });

    // GET: Obtener todos los productos
    app.get(['/', '/products'], async (req, res, next) => {
        try {
            const result = await service.GetProducts();
            const responseData = result && result.data !== undefined ? result.data : result;
            return res.status(200).json(responseData);
        } catch (err) {
            next(err);
        }
    });

    // GET: Obtener producto por ID (al final para evitar colisión con otras rutas GET)
    app.get(['/:id', '/products/:id'], async (req, res, next) => {
        const productId = req.params.id;
        try {
            const result = await service.GetProductById(productId);
            const responseData = result && result.data !== undefined ? result.data : result;
            return res.status(200).json(responseData);
        } catch (err) {
            next(err);
        }
    });
};