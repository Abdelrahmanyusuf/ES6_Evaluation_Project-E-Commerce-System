const cartItemsContainer = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');
const clearCartBtn = document.getElementById('clear-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');
const cartCount = document.getElementById('cart-count');
const userNameSpan = document.getElementById('user-name');

/**
 * Initialize Cart UI
 */
function init() {
    setupAuthUI();
    renderCart();

    clearCartBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your cart?')) {
            clearCart();
            renderCart();
        }
    });

    checkoutBtn.addEventListener('click', () => {
        if (!isLoggedIn()) {
            alert('Please log in to proceed to checkout.');
            window.location.href = 'login.html';
            return;
        }

        const cart = getCart();
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        // Proceed to shipping page
        window.location.href = 'shipping.html';
    });


    // Listen for updates from other tabs/scripts
    window.addEventListener('cartUpdated', renderCart);
}

function setupAuthUI() {
    const user = getCurrentUser();
    if (user) userNameSpan.textContent = `Hello, ${user.username}`;
    document.getElementById('logout-btn').addEventListener('click', () => logout());
}

function renderCart() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalCount;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛍️</div>
                <h3 style="margin-bottom: var(--spacing-md);">Your cart is empty</h3>
                <p style="margin-bottom: var(--spacing-lg); color: var(--text-secondary);">
                    Start shopping to add items to your cart
                </p>
                <a href="products.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        subtotalEl.textContent = '$0.00';
        totalEl.textContent = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <h4>${item.title}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)} each</p>
                
                <div class="cart-item-controls">
                    <div class="qty-control">
                        <button onclick="window.updateQty(${item.id}, ${item.quantity - 1})">−</button>
                        <input type="number" value="${item.quantity}" readonly>
                        <button onclick="window.updateQty(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-item" onclick="window.removeItem(${item.id})">🗑️ Remove</button>
                </div>
            </div>
            <div style="text-align: right; font-weight: 700; color: var(--primary); min-width: 100px;">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `).join('');

    const total = getCartTotal();
    subtotalEl.textContent = `$${total.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;

    window.updateQty = (id, qty) => {
        updateQuantity(id, qty);
        renderCart();
    };
    window.removeItem = (id) => {
        removeFromCart(id);
        renderCart();
    };
}

init();
