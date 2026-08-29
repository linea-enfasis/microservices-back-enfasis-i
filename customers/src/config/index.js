const dotEnv = require('dotenv');

if (process.env.NODE_ENV !== 'prod') {
    const configFile = `./.env.${process.env.NODE_ENV || 'dev'}`;
    dotEnv.config({ path: configFile });
} else {
    dotEnv.config();
}

// Asegurarnos de respaldarlo si no lee el archivo .env.dev específico
dotEnv.config();

module.exports = {
    PORT: process.env.PORT || 8001,
    DB_URL: process.env.MONGODB_URI,
    APP_SECRET: process.env.APP_SECRET || 'my_secret_key'
}