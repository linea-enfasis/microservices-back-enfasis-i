const CustomerModel = require('../database/models/Customer');

module.exports = (app) => {
    // Ruta base del microservicio
    app.use(['/', '/customer', '/customers'], async (req, res, next) => {
        try {
            res.json({ message: "Hello from Customers Microservice" });
        } catch (err) {
            next(err);
        }
    });

    // Endpoint para el registro (Signup)
    app.post(['/signup', '/customer/signup', '/customers/signup'], async (req, res, next) => {
        try {
            const { email, password, phone } = req.body;
            if (!email || !password) {
                return res.status(400).json({ error: 'El correo y la contraseña son obligatorios' });
            }

            let customer = await CustomerModel.findOne({ email });
            if (customer) {
                return res.status(400).json({ error: 'El cliente ya existe' });
            }

            customer = await CustomerModel.create({ email, password, phone });
            return res.status(201).json({ message: 'Registro exitoso', customer });
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    });

    // Endpoint para el inicio de sesión
    app.post(['/login', '/customer/login', '/customers/login'], async (req, res, next) => {
        try {
            const { email } = req.body;
            if (!email) {
                return res.status(400).json({ error: 'El correo es obligatorio' });
            }

            let customer = await CustomerModel.findOne({ email });
            if (!customer) {
                customer = await CustomerModel.create({ email, password: '123' });
            }

            return res.json({ message: 'Login exitoso', email: customer.email });
        } catch (err) {
            return res.status(500).json({ error: err.message });
        }
    });
};