import * as api from '../api/product.api.js';

export async function loadProducts() {
    return api.getProducts();
}

export async function getProduct(id) {
    return api.getProductById(id);
}

export async function addProduct(data) {
    return api.createProduct(data);
}

export async function updateProduct(id, data) {
    return api.updateProduct(id, data);
}

export async function removeProduct(id) {
    return api.deleteProduct(id);
}

