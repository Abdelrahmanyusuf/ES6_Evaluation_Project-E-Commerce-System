// Elements
const userNameSpan = document.getElementById('user-name');
const loginLink = document.getElementById('login-link');
const logoutBtn = document.getElementById('logout-btn');
const productList = document.getElementById('product-list');
const productFilters = document.getElementById('product-filters');
const cartCount = document.getElementById('cart-count');

/**
 * Initialize the application
 */
async function init() {
    setupAuthUI();
    updateCartCount();
    setupBackToTop();

    // Only load products if we are on the home page or products page
    if (productList) {
        await loadCategories();
        await loadProducts();
    }
}

/**
 * Setup Authentication UI components
 */
function setupAuthUI() {
    const user = getCurrentUser();
    if (user) {
        userNameSpan.textContent = `Hello, ${user.username}`;
        loginLink.style.display = 'none';
        logoutBtn.style.display = 'block';
    } else {
        userNameSpan.textContent = '';
        loginLink.style.display = 'block';
        logoutBtn.style.display = 'none';
    }

    logoutBtn.addEventListener('click', () => {
        logout();
    });
}

/**
 * Load and display categories as filter buttons
 */
async function loadCategories() {
    if (!productFilters) return;

    const categories = await getAllCategories();
    if (!categories) return;

    productFilters.innerHTML = `
        <button class="filter-btn active" data-category="all">All Products</button>
        ${categories.map(cat => `
            <button class="filter-btn" data-category="${cat}">${cat}</button>
        `).join('')}
    `;

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            // Update active state
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');
            if (category === 'all') {
                await loadProducts();
            } else {
                await loadProducts(category);
            }
        });
    });
}

/**
 * Load and display products
 * @param {string|null} category - Filter by category
 */
async function loadProducts(category = null) {
    if (!productList) return;

    productList.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: var(--spacing-3xl);"><div style="font-size: 1.5rem; margin-bottom: var(--spacing-md);">⏳</div><p>Loading products...</p></div>';

    let products;
    if (category) {
        products = await getProductsByCategory(category);
    } else {
        products = await getAllProducts();
    }

    if (!products || products.length === 0) {
        productList.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: var(--spacing-3xl);"><p style="color: var(--text-secondary);">No products found.</p></div>';
        return;
    }

    productList.innerHTML = products.map(product => `
        <article class="product-card">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <span class="product-badge">Sale</span>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <span class="star">★★★★★</span>
                    <span>(${Math.floor(Math.random() * 500) + 100} reviews)</span>
                </div>
                <div class="product-price-section">
                    <span class="product-price">$${product.price}</span>
                    <span class="product-old-price">$${(product.price * 1.3).toFixed(2)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-add-cart add-to-cart" data-id="${product.id}">
                        🛒 Add to Cart
                    </button>
                    <button class="btn-wishlist" title="Add to Wishlist">♡</button>
                </div>
            </div>
        </article>
    `).join('');

    // Add cart listeners
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            handleAddToCart(id);
        });
    });
}

/**
 * Add product to cart by ID
 */
async function handleAddToCart(productId) {
    if (!isLoggedIn()) {
        alert('Please log in to add items to your cart.');
        window.location.href = 'login.html';
        return;
    }

    const product = await getProductById(productId);
    if (product) {
        addToCart(product);
        updateCartCount();
        alert(`${product.title} added to cart!`);
    }
}


/**
 * Update cart count display
 */
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('ecommerce_cart') || '[]');
    // Sum quantities
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Listen for cart updates from other scripts
window.addEventListener('cartUpdated', updateCartCount);

/**
 * Back to top functionality
 */
function setupBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Start the app
init();
