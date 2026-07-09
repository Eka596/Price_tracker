import pool from '../pool.mjs';

export async function getProducts() {
    const queryText = `
        SELECT * FROM products
        ORDER BY created_at
    `;

    const result = await pool.query(queryText);
    return result.rows; 
}

export async function getProductById(id) {
    const queryText = `
        SELECT * FROM products 
        WHERE id = $1
    `;

    const result = await pool.query(queryText, [id]);
    return result.rows[0];
}

export async function createProduct(article, name, category, purchase_price, sale_price, quantity, unit) {
    const queryText = `
        INSERT INTO products (article, name, category, purchase_price, sale_price, quantity, unit)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *;
    `;

    const result = await pool.query(queryText, [article, name, category, purchase_price, sale_price, quantity, unit]);
    return result.rows[0];
}

export async function deleteProduct(id) {
    const queryText = `
        DELETE FROM products 
        WHERE id = ANY($1)
    `;

    await pool.query(queryText, [id]);
}

export async function updateProduct(id, data) {
    const fields = [];
    const values = [];
    let index = 1;

    for (const [key, value] of Object.entries(data)) {
        if (key === 'id') continue;

        if (value !== undefined) {
            fields.push(`${key} = $${index++}`);
            values.push(value);
        }
    }

    if (fields.length === 0) {
        throw new Error('Нет полей для обновления');
    }

    values.push(id);

    const queryText = `
        UPDATE products
        SET ${fields.join(', ')}
        WHERE id = $${index}
        RETURNING *;
    `;

    const result = await pool.query(queryText, values);
    return result.rows[0];
}

export async function updatePrice(price, id) {
    const values = [id, price];

    const queryText = `
        INSERT INTO price_records (product_id, price)
        VALUES ($1, $2)
    `;

    const result = await pool.query(queryText, values);
}