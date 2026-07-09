const pool = require('../pool');

async function postPriceRecords(req, res) {

    try {
        const { id } = req.params;
        const { price } = req.body;

        if (price === undefined || price === null) {
            return res.status(400).json({ error: 'Price is required' });
        }
        if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
            return res.status(400).json({ error: 'Invalid price' });
        }

        const productCheck = await pool.query(`SELECT id FROM products WHERE id = $1`, [id]);

        if (productCheck.rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const queryText = `
            INSERT INTO price_records (product_id, price)
            VALUES ($1, $2)
            RETURNING *
        `;

            const result = await pool.query(queryText, [id, price]);
            res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error adding price record:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function getPriceRecords(req, res) {

    try {
        const { id } = req.params;

        const queryText = `
            SELECT * FROM price_records
            WHERE product_id = $1
            ORDER BY created_at DESC
        `;

        const productCheck = await pool.query('SELECT id FROM products WHERE id = $1', [id]);
        if (productCheck.rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const result = await pool.query(queryText, [id]);
        res.json(result.rows);
    } catch (err) {
        console.error('Error fetching price record:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// Функция, которая регистрирует маршруты в приложении
function priceRecordsRoutes(app) {
    app.post('/api/products/:id/prices', postPriceRecords);
    app.get('/api/products/:id/prices', getPriceRecords)
}

module.exports = priceRecordsRoutes;