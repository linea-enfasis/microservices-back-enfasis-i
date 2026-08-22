const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8003;
const DB_URL = process.env.DB_URL;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Shopping service is up and running!' });
});

const StartServer = async () => {
    try {
        if (!DB_URL) {
            throw new Error("Environment variable DB_URL is required");
        }
        await mongoose.connect(DB_URL);
        console.log('Database connected');

        app.listen(PORT, () => {
            console.log(`Shopping service is listening to port ${PORT}`);
        });
    } catch (error) {
        console.log('Error ============');
        console.log(error);
        process.exit(1);
    }
};

StartServer();