import * as productService from '../services/product.service.mjs';

/**
 * POST /api/products
 * Создать товар
 * 
 * Body:
 * {
 * name: string,
 * url: string,
 * price: number
 * }
 * 
 * Response (201):
 * {
 * id: number,
 * name: string,
 * url: string,
 * price: number
 * }
 * 
 * Errors:
 * 400 - Invalid data
 * 500 - Internal Server Error
 */
export async function createProduct(req, res) {
    try {
        const { article, name, category, purchase_price, sale_price, quantity, unit } = req.body;
        const result = await productService.createProduct({
            article, 
            name, 
            category, 
            purchase_price, 
            sale_price,
            quantity,
            unit, 
        });

        res.status(201).json(result);
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function getProducts(req, res) {
    try {
        const result = await productService.getProducts();

        res.status(200).json(result);
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function getProductById(req, res) {
    try {
        const { id } = req.params;

        const result = await productService.getProductById({
            id,
        });

        res.status(200).json(result);
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function deleteProduct(req, res) {
    try {
        const { id } = req.body;

        const result = await productService.deleteProduct({
            id,
        });

        res.status(200).json(result);
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

export async function updateProduct(req, res) {
    try {
        const { id } = req.params;
        const { article, name, category, purchase_price, sale_price, quantity, unit } = req.body;

        const result = await productService.updateProduct({
            id,
            article, 
            name, 
            category, 
            purchase_price, 
            sale_price,
            quantity,
            unit, 
        });

        res.status(200).json(result);
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}