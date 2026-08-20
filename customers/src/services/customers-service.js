const { CustomerRepository } = require('../database');
const { FormateData } = require('../utils');
const { APIError } = require('../utils/app-errors');

class CustomersService {
    constructor() {
        this.repository = new CustomerRepository();
    }

    async GetCustomers() {
        try {
            const customers = await this.repository.FindAll();
            return FormateData({ customers });
        } catch (err) {
            throw new APIError('GetCustomersError', 500, err.message);
        }
    }

    async GetCustomerById(id) {
        try {
            const customer = await this.repository.FindById(id);
            return FormateData(customer);
        } catch (err) {
            if (err instanceof APIError) throw err;
            throw new APIError('GetCustomerByIdError', 500, err.message);
        }
    }
}

module.exports = CustomersService;
