import pool from './pool.mjs';

async function createProductsTable() {
    try {
        if (await tableExists('products')) {
            console.log('Таблица "products" уже существует');
            return;
        }

        const queryText = `
            CREATE TABLE IF NOT EXISTS products (
            id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
            article TEXT UNIQUE,

            name TEXT NOT NULL,
            description TEXT,
            category TEXT,

            purchase_price NUMERIC(12,2) NOT NULL,
            sale_price NUMERIC(12,2),

            quantity TEXT,
            unit TEXT NOT NULL,
            
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );`;

        await pool.query(queryText);
        console.log('Таблица "products" успешно создана');
    } catch (err) {
        console.error('Ошибка при создании таблицы "products":', err);
    }
}

async function createPriceRecordsTable() {
    try {
        if (await tableExists('price_records')) {
            console.log('Таблица "price_records" уже существует');
            return;
        }

        const queryText = `
            CREATE TABLE IF NOT EXISTS price_records (
            id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
            product_id INT REFERENCES products(id) ON DELETE CASCADE,

            field_name TEXT NOT NULL,
            value NUMERIC(10,2),

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );`;

        await pool.query(queryText);
        console.log('Таблица "price_records" успешно создана');
    } catch (err) {
        console.error('Ошибка при создании таблицы "price_records":', err);
    }
}

// async function createCategoriesTable() {
//     try {
//         if (await tableExists('categories')) {
//             console.log('Таблица "categories" уже существует');
//             return;
//         }

//         const queryText = `
//             CREATE TABLE IF NOT EXISTS categories (
//             id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
//             category TEXT UNIQUE
//         );`;

//         await pool.query(queryText);
//         console.log('Таблица "categories" успешно создана');
//     } catch (err) {
//         console.error('Ошибка при создании таблицы "categories":', err);
//     }
// }

// async function fillCategoriesTable() {
//     try {
//         const queryText = `
//             INSERT INTO categories (category)
//             ('тут был список на 100 категорий, но я передумал'),
//         `;

//         await pool.query(queryText);
//         console.log('Таблица "categories" успешно создана');
//     } catch (err) {
//         console.error('Ошибка при создании таблицы "categories":', err);
//     }
// }

async function createPSoldsItemsTable() {
    try {
        if (await tableExists('solds_items')) {
            console.log('Таблица "solds_items" уже существует');
            return;
        }

        const queryText = `
            CREATE TABLE IF NOT EXISTS solds_items (
            id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
            product_id INT REFERENCES products(id) ON DELETE CASCADE,
            price_id INT REFERENCES price_records(id) ON DELETE CASCADE,
            quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );`;

        await pool.query(queryText);
        console.log('Таблица "solds_items" успешно создана');
    } catch (err) {
        console.error('Ошибка при создании таблицы "solds_items":', err);
    }
}

async function tableExists(tableName) {
    const result = await pool.query(
        `SELECT EXISTS (
            SELECT FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name = $1
        )`,
        [tableName]
    );
    return result.rows[0].exists;
}

async function initializeDatabase() {
    await createProductsTable();
    await createPriceRecordsTable();
    await createPSoldsItemsTable();

    
}

export default initializeDatabase;