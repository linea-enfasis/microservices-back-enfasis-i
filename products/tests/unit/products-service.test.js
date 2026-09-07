const ProductsService = require('../../src/services/products-service');

describe('Pruebas Unitarias - ProductsService con Mocks (Tienda de Ropa Deportiva)', () => {
    let service;
    let mockRepository;

    beforeEach(() => {
        service = new ProductsService();
        // Aislamiento del componente individual mediante mocks
        mockRepository = {
            CreateProduct: jest.fn(),
            Products: jest.fn(),
            FindById: jest.fn(),
            FindByCategory: jest.fn()
        };
        service.repository = mockRepository;
    });

    it('Debe crear un producto de ropa deportiva aislando el repositorio con mock', async () => {
        const mockProduct = {
            _id: 'prod_123',
            name: 'Camiseta Dry-Fit Running Pro',
            type: 'ropa deportiva',
            category: 'Camisetas',
            price: 55000,
            size: 'M'
        };
        mockRepository.CreateProduct.mockResolvedValue(mockProduct);

        const result = await service.CreateProduct({
            name: 'Camiseta Dry-Fit Running Pro',
            type: 'ropa deportiva',
            category: 'Camisetas',
            price: 55000,
            size: 'M'
        });

        expect(mockRepository.CreateProduct).toHaveBeenCalledTimes(1);
        const data = result && result.data !== undefined ? result.data : result;
        expect(data.name).toBe('Camiseta Dry-Fit Running Pro');
        expect(data.price).toBe(55000);
        expect(data._id).toBe('prod_123');
    });

    it('Debe listar los productos y generar la lista de categorías mediante mocks', async () => {
        const mockList = [
            { name: 'Leggings de Compresión', type: 'ropa deportiva', category: 'Leggings' },
            { name: 'Shorts de Entrenamiento', type: 'shorts', category: 'Shorts' }
        ];
        mockRepository.Products.mockResolvedValue(mockList);

        const result = await service.GetProducts();
        const data = result && result.data !== undefined ? result.data : result;

        expect(mockRepository.Products).toHaveBeenCalledTimes(1);
        expect(data.products).toHaveLength(2);
        expect(data.categories).toContain('ropa deportiva');
        expect(data.categories).toContain('shorts');
    });

    it('Debe consultar un producto por ID usando mock', async () => {
        const mockItem = {
            _id: 'item_456',
            name: 'Chaqueta Rompevientos Reflectiva',
            price: 145000,
            size: 'XL'
        };
        mockRepository.FindById.mockResolvedValue(mockItem);

        const result = await service.GetProductById('item_456');
        const data = result && result.data !== undefined ? result.data : result;

        expect(mockRepository.FindById).toHaveBeenCalledWith('item_456');
        expect(data.name).toBe('Chaqueta Rompevientos Reflectiva');
        expect(data.price).toBe(145000);
    });

    it('Debe filtrar productos por categoría usando mock', async () => {
        const mockFiltered = [
            { name: 'Hoodie Deportivo Térmico', category: 'Buzos', price: 115000 }
        ];
        mockRepository.FindByCategory.mockResolvedValue(mockFiltered);

        const result = await service.GetProductsByCategory('Buzos');
        const data = result && result.data !== undefined ? result.data : result;

        expect(mockRepository.FindByCategory).toHaveBeenCalledWith('Buzos');
        expect(data).toHaveLength(1);
        expect(data[0].name).toBe('Hoodie Deportivo Térmico');
    });
});
