import * as productRepository from '../repositories/product.repository.mjs';

/**
 * Создает товар
 * 
 * 
 * 
 * @returns {Promise<Object>}
 */
export async function createProduct(data) {
    return productRepository.createProduct(
        data.article,
        data.name,
        data.category,
        data.purchase_price,
        data.sale_price,
        data.quantity,
        data.unit,
    );
}

export async function getProducts() {
    return productRepository.getProducts();
}

export async function getProductById(data) {
    return productRepository.getProductById(
        data.id,
    );
}

export async function deleteProduct(data) {
    return productRepository.deleteProduct(
        data.id,
    );
}

export async function updateProduct(data) {

    return productRepository.updateProduct(
        data.id, 
        data,
    );
}