const API_BASE_URL = 'https://fakestoreapi.com';

/**
 * Common fetch function to reduce repetition
 * @param {string} endpoint - API endpoint
 * @returns {Promise<any>} - Data from API
 */
async function fetchData(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("API Fetch Error:", error);
        return null;
    }
}

/**
 * Fetch all products
 */
async function getAllProducts() {
    return await fetchData('/products');
}

/**
 * Fetch products by category
 */
async function getProductsByCategory(category) {
    return await fetchData(`/products/category/${category}`);
}

/**
 * Fetch a single product by ID
 */
async function getProductById(productId) {
    return await fetchData(`/products/${productId}`);
}

/**
 * Fetch all categories
 */
async function getAllCategories() {
    return await fetchData('/products/categories');
}
