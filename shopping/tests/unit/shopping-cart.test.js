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
