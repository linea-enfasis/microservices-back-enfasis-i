const mongoose = require('mongoose');
const { DB_URL } = require('../config');

module.exports = async () => {
    try {
        await mongoose.connect(DB_URL);
        console.log('Db Connected (shopping)');
    } catch (error) {
        console.log('Error connecting to Db');
        console.log(error);
    }
};
