const pool = require('../pool');

async function createProduct(req, res) {

    try {
        const { name, url, price } = req.body;

        const validationError = validateProductFields(name, url, price);
        if (validationError) {
            return res.status(validationError.status).json({ error: validationError.error });
        }
        
        const queryText = `
            INSERT INTO products (name, url, price) 
            VALUES ($1, $2, $3) 
            RETURNING *;
        `;

        const result = await pool.query(queryText, [name, url, price]);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error adding product:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function getProducts(req, res) {

    try {
        const result = await pool.query(`
            SELECT p.*,
            COALESCE(SUM(si.quantity), 0) AS sold_quantity
            FROM products p
            LEFT JOIN solds_items si ON p.id = si.product_id
            GROUP BY p.id
            ORDER BY p.created_at DESC;
            `);
        res.json(result.rows);

    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function getProductById(req, res) {

    try {
        const { id } = req.params;
        const product = await findProductById(id);

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.json(product);
    } catch (err) {
        console.error('Error fetching product:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function deleteProduct(req, res) {

    try {
        const { id } = req.params;
        const product = await findProductById(id);

        const queryText = `
            DELETE FROM products
            WHERE id = $1
            RETURNING *;
        `;

        const result = await pool.query(queryText, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error deleting product:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

async function delMultProducts(req, res) {

    try {
        const { ids } = req.body;

        if (!ids || ids.length === 0) {
            return res.status(400).json({ error: 'No ID specified for deletion' });
        }

        const queryText = `
            DELETE FROM products 
            WHERE id = ANY($1)
        `;

        await pool.query(queryText, [ids]);
        res.json({ success: true, message: 'Items successfully deleted' });
    } catch (err) {
        console.error('Error deleting product:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// async function putProducts(req, res) {

//     try {
//         const { id } = req.params;
//         const { name, url, price } = req.body;

//         const validationError = validateProductFields(name, url, price);
//         if (validationError) {
//             return res.status(validationError.status).json({ error: validationError.error });
//         }

//         const queryText = `
//         UPDATE products
//         SET name = $1, url = $2, price = $3
//         WHERE id = $4
//         RETURNING *;
//         `;

//         const result = await pool.query(queryText, [name, url, price, id]);

//         if (result.rows.length === 0) {
//             return res.status(404).json({ error: 'Товар не найден' });
//         }

//         res.json(result.rows[0]);
//     } catch (err) {

//         if (err.code === '23505') {
//             return res.status(409).json({ error: 'A product with this name already exists' });
//         }

//         console.error('Error updating product:', err);
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// }

async function patchProduct(req, res) {

    try {
        const { id } = req.params;
        const updates = req.body;
        const product = await findProductById(id);

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const updatedProduct = { ...product };
        for (let key of Object.keys(updates)) {
            if (updates[key] !== undefined) {
                updatedProduct[key] = updates[key];
            }
        }

        await updateProduct(id, updatedProduct);
        res.json(updatedProduct);

    } catch (err) {
        console.error('Error updating product:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

// Обновить продукт (запрос в бд)
async function updateProduct(id, updatedProduct) {
    const queryText = `
        UPDATE products
        SET name = $1, url = $2, price = $3 WHERE id = $4
    `;

    const values = [updatedProduct.name, updatedProduct.url, updatedProduct.price, id];

    await pool.query(queryText, values);
}

// Найти продукт по ид и вернуть объект
async function findProductById(id) {
    const queryText = `
        SELECT * FROM products 
        WHERE id = $1
    `;

    const result = await pool.query(queryText, [id]);
    return result.rows[0] || null;
}

async function findLastPriceById(product_id) {
    const queryText = `
        SELECT * FROM price_records 
        WHERE product_id = $1
        ORDER BY created_at DESC LIMIT 1
    `;

    const result = await pool.query(queryText, [product_id]);
    return result.rows[0] || null;
}


async function createSaleRecord(req, res) {

    try {
        const { productId, quantity } = req.body;
        const priceRecord = await findLastPriceById(productId);
        const price_id = priceRecord.id;
        const product_id = productId;

        const queryText = `
            INSERT INTO solds_items (product_id, price_id, quantity) 
            VALUES ($1, $2, $3) 
            RETURNING *;
        `;

        const result = await pool.query(queryText, [product_id, price_id, quantity || 1]);
        res.status(201).json(result.rows[0]);

    } catch (err) {
        console.error('Error adding sale record:', err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}






// Проверяем корректность обязательных полей
function validateProductFields(name, url, price) {

    if (!name?.trim()) {
        return { status: 400, error: 'Name is required' };
    }

    if (price === undefined || price === null) {
        return { status: 400, error: 'Price is required' };
    }

    if (typeof name !== 'string' || typeof url !== 'string' || !Number.isFinite(price) || price < 0) {
        return { status: 400, error: 'Invalid input data!' };
    }

    return null;
}



// Функция, которая регистрирует маршруты в приложении
function productsRoutes(app) {
    app.post('/api/products', createProduct);
    app.get('/api/products', getProducts);
    app.get('/api/products/:id', getProductById);
    app.delete('/api/products/delmult', delMultProducts);
    app.delete('/api/products/delete/:id', deleteProduct);
    app.patch('/api/products/edit/:id', patchProduct);

    app.post('/api/sale', createSaleRecord);
}

module.exports = productsRoutes;