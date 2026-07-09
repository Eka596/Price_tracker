import dotenv from 'dotenv';
import express from 'express';
dotenv.config();

import pool from './pool.mjs';
import initializeDatabase from './db.mjs';
import setRoutes from './routes/products.routes.mjs';

const app = express();
const port = 3000;

import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Статика и маршруты
app.use(express.static(path.join(__dirname, '..', 'public')));
const route = app; //
// require('./routes/products')(app);
// require('./routes/priceRecords')(app);
setRoutes(route);

async function startServer() {
    try {
        const result = await pool.query('SELECT NOW() AS current_time;');
        let currentTime = result.rows[0].current_time;
        console.log(`Connection is success! Current time is ${currentTime}`);

        app.listen(port, () => {
            console.log(`App listening on port http://localhost:${port}`);
        });

        initializeDatabase();
    } catch (err) {
        console.error('Database connection error:', err.message);
    }
}

startServer();