const express = require('express');
const config = require('./src/config');
const database = require('./src/database');
const expressApp = require('./src/express-app');

config.requireVars('DB_URL', 'JWT_SECRET');

const StartServer = async () => {
    const app = express();

    await database();
    await expressApp(app);

    app.listen(config.PORT, () => {
        console.log(`listening to port ${config.PORT}`);
    });
};

StartServer();
