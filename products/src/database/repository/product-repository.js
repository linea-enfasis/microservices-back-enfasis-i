const { ProductModel } = require('../models');
const { APIError, NotFoundError, STATUS_CODES } = require('../../utils/app-errors');

class ProductRepository {
    async CreateProduct({ name, desc, description, type, category, unit, price, available, suplier, banner, size }) {
        try {
            const product = new ProductModel({
                name,
                desc: desc || description,
                description: description || desc,
                type: type || category || 'general',
                category: category || type || 'general',
                unit: unit || 1,
                price,
                available: available !== undefined ? available : true,
                suplier,
                banner: banner || '',
                size
            });
            const productResult = await product.save();
            return productResult;
        } catch (err) {
            throw new APIError('API Error', (STATUS_CODES && STATUS_CODES.INTERNAL_ERROR) || 500, err.message || 'Unable to Create Product');
        }
    }

    async Products() {
        try {
            return await ProductModel.find();
        } catch (err) {
            throw new APIError('API Error', (STATUS_CODES && STATUS_CODES.INTERNAL_ERROR) || 500, 'Unable to Get Products');
        }
    }

    async FindAll() {
        return this.Products();
    }

    async FindById(id) {
        try {
            const product = await ProductModel.findById(id);
            if (!product) {
                throw new NotFoundError('Product not found');
            }
            return product;
        } catch (err) {
            if (err instanceof NotFoundError) throw err;
            throw new APIError('API Error', (STATUS_CODES && STATUS_CODES.INTERNAL_ERROR) || 500, 'Unable to Find Product');
        }
    }

    async FindByCategory(category) {
        try {
            const products = await ProductModel.find({
                $or: [{ type: category }, { category: category }]
            });
            return products;
        } catch (err) {
            throw new APIError('API Error', (STATUS_CODES && STATUS_CODES.INTERNAL_ERROR) || 500, 'Unable to Find Category');
        }
    }

    async FindSelectedProducts(selectedIds) {
        try {
            const products = await ProductModel.find({ _id: { $in: selectedIds } });
            return products;
        } catch (err) {
            throw new APIError('API Error', (STATUS_CODES && STATUS_CODES.INTERNAL_ERROR) || 500, 'Unable to Find Products');
        }
    }
}

module.exports = ProductRepository;