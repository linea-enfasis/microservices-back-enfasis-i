const crypto = require('crypto');
if (!globalThis.crypto) globalThis.crypto = crypto;

const mongoose = require('mongoose');
const { DB_URL } = require('../config');

module.exports = async () => {
    try {
        await mongoose.connect(DB_URL);
        console.log('Database connected');
    } catch (error) {
        console.log('Error ============');
        console.log(error);
        process.exit(1);
    }
};