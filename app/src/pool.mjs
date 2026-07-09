import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
    host: 'localhost',
    port: 5432,
    database: 'PriceTracker',
    user: 'postgres',
    password: process.env.DB_PASSWORD
});

export default pool;