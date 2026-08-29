const { ProductRepository } = require('../database');
const { FormateData } = require('../utils');
const { APIError } = require('../utils/app-errors');

class ProductsService {
    constructor() {
        this.repository = new ProductRepository();
    }

    async CreateProduct(userInputs) {
        try {
            const productResult = await this.repository.CreateProduct(userInputs);
            return FormateData(productResult);
        } catch (err) {
            if (err instanceof APIError) throw err;
            throw new APIError('CreateProductError', 500, err.message);
        }
    }

    async GetProducts() {
        try {
            const products = await this.repository.Products();
            let categories = {};
            products.forEach((item) => {
                const cat = item.type || item.category;
                if (cat) categories[cat] = cat;
            });
            return FormateData({
                products,
                categories: Object.keys(categories)
            });
        } catch (err) {
            if (err instanceof APIError) throw err;
            throw new APIError('GetProductsError', 500, err.message);
        }
    }

    async GetProductById(id) {
        try {
            const product = await this.repository.FindById(id);
            return FormateData(product);
        } catch (err) {
            if (err instanceof APIError) throw err;
            throw new APIError('GetProductByIdError', 500, err.message);
        }
    }

    async GetProductsByCategory(category) {
        try {
            const products = await this.repository.FindByCategory(category);
            return FormateData(products);
        } catch (err) {
            if (err instanceof APIError) throw err;
            throw new APIError('GetProductsByCategoryError', 500, err.message);
        }
    }

    async GetSelectedProducts(selectedIds) {
        try {
            const products = await this.repository.FindSelectedProducts(selectedIds);
            return FormateData(products);
        } catch (err) {
            if (err instanceof APIError) throw err;
            throw new APIError('GetSelectedProductsError', 500, err.message);
        }
    }

    async GetProductPayload(userId, { productId, qty }, event) {
        const product = await this.repository.FindById(productId);
        if (product) {
            const payload = {
                event: event,
                data: { userId, product, qty }
            };
            return FormateData(payload);
        } else {
            return FormateData({ error: 'No product available' });
        }
    }
}

module.exports = ProductsService;