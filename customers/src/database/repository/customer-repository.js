const { CustomerModel } = require('../models');
const { NotFoundError } = require('../../utils/app-errors');

class CustomerRepository {
    async Create(customer) {
        return CustomerModel.create(customer);
    }

    async FindByEmail(email) {
        return CustomerModel.findOne({ email });
    }

    async FindAll() {
        return CustomerModel.find({});
    }

    async FindById(id) {
        const customer = await CustomerModel.findById(id);

        if (!customer) {
            throw new NotFoundError('Customer not found');
        }

        return customer;
    }
}

module.exports = CustomerRepository;
