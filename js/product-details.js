const detailContainer = document.getElementById('product-detail-container');
const cartCount = document.getElementById('cart-count');
const userNameSpan = document.getElementById('user-name');
const loginLink = document.getElementById('login-link');
const logoutBtn = document.getElementById('logout-btn');

/**
 * Initialize page
 */
async function init() {
    setupAuthUI();
    updateCartCount();

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId) {
        const product = await getProductById(productId);
        if (product) {
            renderDetails(product);
        } else {
            detailContainer.innerHTML = '<p>Product not found.</p>';
        }
    } else {
        window.location.href = 'index.html';
    }
}

function setupAuthUI() {
    const user = getCurrentUser();
    if (user) {
        userNameSpan.textContent = `Hello, ${user.username}`;
        loginLink.style.display = 'none';
        logoutBtn.style.display = 'block';
    }
    logoutBtn.addEventListener('click', () => logout());
}

function renderDetails(product) {
    detailContainer.innerHTML = `
        <!-- PRODUCT GALLERY -->
        <div class="product-gallery">
            <img src="${product.image}" alt="${product.title}">
        </div>

        <!-- PRODUCT INFO -->
        <div class="product-details-info">
            <span class="product-category">${product.category}</span>
            
            <h1 class="product-title-large">${product.title}</h1>

            <!-- PRODUCT RATING -->
            <div class="product-rating">
                <span class="star">★★★★★</span>
                <span>
                    ${product.rating ? product.rating.rate : '4.5'} out of 5
                    (${product.rating ? product.rating.count : Math.floor(Math.random() * 500) + 100} reviews)
                </span>
            </div>

            <!-- PRODUCT PRICING -->
            <div class="product-pricing">
                <span class="price-label">Price:</span>
                <span class="price-current">$${product.price.toFixed(2)}</span>
                <span class="price-original">$${(product.price * 1.3).toFixed(2)}</span>
            </div>

            <!-- STOCK STATUS -->
            <div class="stock-indicator">
                <span class="stock-dot"></span>
                <span style="color: var(--success);">In Stock (15+ available)</span>
            </div>

            <!-- DESCRIPTION -->
            <p class="product-description">
                ${product.description}
            </p>

            <!-- QUANTITY SELECTOR -->
            <div class="quantity-selector">
                <label class="qty-label">Quantity:</label>
                <div class="qty-input">
                    <button class="qty-btn" id="qty-decrease">−</button>
                    <input type="number" class="qty-value" id="qty-value" value="1" min="1" max="100">
                    <button class="qty-btn" id="qty-increase">+</button>
                </div>
            </div>

            <!-- ACTION BUTTONS -->
            <div class="product-actions-large">
                <button class="btn btn-primary btn-add-to-cart-large add-to-cart-btn" style="padding: 0.75rem 2rem; font-size: 1rem;">
                    🛒 Add to Cart
                </button>
                <button class="btn btn-outline btn-wishlist-large" title="Add to Wishlist" style="padding: 0.75rem 1.5rem;">
                    ♡ Wishlist
                </button>
            </div>

            <!-- SHIPPING INFO -->
            <div style="margin-top: var(--spacing-xl); padding-top: var(--spacing-xl); border-top: 1px solid var(--border);">
                <div style="display: flex; gap: var(--spacing-lg); font-size: 0.875rem; color: var(--text-secondary);">
                    <div>
                        <strong style="color: var(--text-primary);">🚚 Free Shipping</strong><br>
                        On orders over $50
                    </div>
                    <div>
                        <strong style="color: var(--text-primary);">✓ Secure Checkout</strong><br>
                        Safe payment methods
                    </div>
                    <div>
                        <strong style="color: var(--text-primary);">↩️ Easy Returns</strong><br>
                        30-day return policy
                    </div>
                </div>
            </div>
        </div>
    `;

    // Quantity controls
    const qtyValue = document.getElementById('qty-value');
    document.getElementById('qty-decrease').addEventListener('click', () => {
        if (qtyValue.value > 1) qtyValue.value = parseInt(qtyValue.value) - 1;
    });
    document.getElementById('qty-increase').addEventListener('click', () => {
        qtyValue.value = parseInt(qtyValue.value) + 1;
    });

    // Add to cart button
    document.querySelector('.add-to-cart-btn').addEventListener('click', () => {
        if (!isLoggedIn()) {
            alert('Please log in to add items to your cart.');
            window.location.href = 'login.html';
            return;
        }

        const quantity = parseInt(qtyValue.value) || 1;
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        updateCartCount();

        // Show success message
        const btn = document.querySelector('.add-to-cart-btn');
        const originalText = btn.textContent;
        btn.textContent = '✓ Added!';
        btn.disabled = true;
        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
        }, 2000);
    });
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('ecommerce_cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
}

init();
