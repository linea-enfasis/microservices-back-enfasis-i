const express = require('express');
const { PORT } = require('./config');
const { databaseConnection } = require('./database'); // o ajusta según tu exportación
const customer = require('./api/customers');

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