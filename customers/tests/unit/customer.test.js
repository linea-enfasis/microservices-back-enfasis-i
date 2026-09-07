const { GenerateSalt, GeneratePassword, ValidatePassword, GenerateSignature, FormateData } = require('../../src/utils');

describe('Pruebas Unitarias - Microservicio de Clientes (Customers)', () => {
    it('Debe generar un hash seguro de contraseña con salt y validarlo correctamente', async () => {
        const plainPassword = 'PasswordSeguro123!';
        const salt = await GenerateSalt();
        const hashedPassword = await GeneratePassword(plainPassword, salt);

        expect(hashedPassword).toBeDefined();
        expect(hashedPassword).not.toBe(plainPassword);

        const isValid = await ValidatePassword(plainPassword, hashedPassword, salt);
        expect(isValid).toBe(true);

        const isWrong = await ValidatePassword('ContraseñaIncorrecta', hashedPassword, salt);
        expect(isWrong).toBe(false);
    });

    it('Debe generar un token JWT firmado para la sesión de un cliente', async () => {
        const payload = {
            _id: 'cust_888',
            email: 'deportista@tienda.com'
        };

        const token = await GenerateSignature(payload);
        expect(typeof token).toBe('string');
        expect(token.split('.')).toHaveLength(3); // Formato JWT: Header.Payload.Signature
    });

    it('Debe formatear la respuesta del cliente de forma estandarizada con FormateData', () => {
        const rawData = { name: 'Sandra Gómez', email: 'sandra@tienda.com' };
        const result = FormateData(rawData);

        expect(result).toHaveProperty('data');
        expect(result.data.name).toBe('Sandra Gómez');
    });
});
