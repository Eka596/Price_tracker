import pool from '../pool.mjs';

export async function getCategories() {
    const queryText = `
        SELECT * FROM categories
        ORDER BY id
    `;

    const result = await pool.query(queryText);
    return result.rows; 
}