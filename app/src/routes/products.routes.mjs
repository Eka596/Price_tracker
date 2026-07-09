import * as productController from '../controllers/product.controller.mjs';
import * as categoryController from '../controllers/category.controller.mjs';

export default function setRoutes(route) {
    route.post('/api/products', productController.createProduct);
    route.get('/api/products', productController.getProducts);
    route.get('/api/products/:id', productController.getProductById);
    route.delete('/api/products/delete', productController.deleteProduct);
    route.patch('/api/products/:id', productController.updateProduct);

    route.patch('/api/categories', categoryController.getCategories);
}