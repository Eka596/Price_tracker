import * as categoryRepository from '../repositories/category.repository.mjs';

export async function getCategories() {
    return categoryRepository.getCategories();
}