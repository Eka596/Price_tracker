import * as categoryService from '../services/category.service.mjs';

export async function getCategories(req, res) {
    try {
        const result = await categoryService.getCategories();

        res.status(200).json(result);
    } catch (error) {
        console.error('Error fetching category:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}