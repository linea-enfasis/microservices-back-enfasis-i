require('dotenv').config();

module.exports = {
    PORT: process.env.PORT || 8000,
    DB_URL: process.env.DB_URL,
    APP_SECRET: process.env.APP_SECRET,
    requireVars: (name) => {
        if (!process.env[name]) {
            throw new Error(`Environment variable ${name} is required`);
        }
    }
};