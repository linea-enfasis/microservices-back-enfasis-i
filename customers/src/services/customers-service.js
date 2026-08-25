const { CustomerRepository } = require('../database');
const { FormateData } = require('../utils');
const { APIError, BadRequestError, UnauthorizedError } = require('../utils/app-errors');
const { hashPassword, comparePassword, generateToken } = require('../auth/auth');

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

    async Signup({ name, email, password, phone, address }) {
        try {
            const existing = await this.repository.FindByEmail(email);
            if (existing) {
                throw new BadRequestError('Email already registered');
            }

            const hashedPassword = await hashPassword(password);
            const customer = await this.repository.Create({ name, email, password: hashedPassword, phone, address });

            const token = generateToken(customer);
            return FormateData({ id: customer._id, name: customer.name, email: customer.email, token });
        } catch (err) {
            if (err instanceof APIError) throw err;
            throw new APIError('SignupError', 500, err.message);
        }
    }

    async Login({ email, password }) {
        try {
            const customer = await this.repository.FindByEmail(email);
            if (!customer) {
                throw new UnauthorizedError('Invalid credentials');
            }

            const valid = await comparePassword(password, customer.password);
            if (!valid) {
                throw new UnauthorizedError('Invalid credentials');
            }

            const token = generateToken(customer);
            return FormateData({ id: customer._id, name: customer.name, email: customer.email, token });
        } catch (err) {
            if (err instanceof APIError) throw err;
            throw new APIError('LoginError', 500, err.message);
        }
    }
}

module.exports = CustomersService;
