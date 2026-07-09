export async function createProduct(data) {
    const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    return res.json();
}

export async function getProducts() {
    const res = await fetch('/api/products');
    return res.json();
}

export async function getProductById(id) {
    const res = await fetch(`/api/products/${id}`);
    return res.json();
}

export async function deleteProduct(id) {
    const res = await fetch(`/api/products/delete`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
    });
}

export async function updateProduct(id, data) {
    const res = await fetch(`/api/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
}
