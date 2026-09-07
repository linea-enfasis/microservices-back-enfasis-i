const crypto = require('crypto');
if (!globalThis.crypto) globalThis.crypto = crypto;

const mongoose = require('mongoose');
const { DB_URL } = require('../config');

module.exports = async () => {
    try {
        const mongoUrl = DB_URL || process.env.DB_URL || 'mongodb://c-customers-db:27017/customers';
        await mongoose.connect(mongoUrl);
        console.log('Database connected');
    } catch (error) {
        console.log('Error ============');
        console.log(error);
        process.exit(1);
    }
};