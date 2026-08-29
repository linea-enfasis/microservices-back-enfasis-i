const dotenv = require('dotenv');

if (process.env.NODE_ENV !== 'prod') {
  const configFile = `./.env.${process.env.NODE_ENV || 'dev'}`;
  dotenv.config({ path: configFile });
} else {
  dotenv.config();
}

module.exports = {
  PORT: process.env.PORT,
  CUSTOMERS_BASE_URL: process.env.CUSTOMERS_BASE_URL,
  PRODUCTS_BASE_URL: process.env.PRODUCTS_BASE_URL,
  SHOPPING_BASE_URL: process.env.SHOPPING_BASE_URL,
};