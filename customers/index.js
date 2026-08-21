const express = require('express');
const { PORT } = require('./src/config');
const { databaseConnection } = require('./src/database');
const customer = require('./src/api/customers');

const StartServer = async() => {

    const app = express();

    await databaseConnection();

    app.use(express.json());

    customer(app);

    app.listen(PORT, () => {
        console.log(`Customers service is listening to port ${PORT}`);
    })
    .on('error', (err) => {
        console.log(err);
        process.exit(1);
    });
}

StartServer();