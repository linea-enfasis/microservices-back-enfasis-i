const CustomerModel = require('../database/models/Customer');

module.exports = (app) => {
    app.use('/customer', async (req, res, next) => {
        try {
            res.json({ message: "Hello from Customers Microservice" });
        } catch (err) {
            next(err);
        }
    });
}
