// ============================================
// SHOPPING CART API CLIENT
// ============================================

class CartAPI {
    constructor() {
        this.cart = [];
        this.summary = { total_items: 0, total_quantity: 0, total_price: 0 };
    }

    // Get cart from server
    async getCart() {
        if (!authAPI.isAuthenticated()) {
            return { success: false, message: 'Please sign in to view cart' };
        }

        try {
            const response = await fetch(`${API_URL}/cart`, {
                headers: authAPI.getAuthHeaders()
            });

            const data = await response.json();
            if (data.success) {
                this.cart = data.cart;
                this.summary = data.summary;
                updateCartUI();
            }
            return data;
        } catch (error) {
            console.error('Get cart error:', error);
            return { success: false, message: 'Network error' };
        }
    }

    // Add item to cart
    async addToCart(product) {
        if (!authAPI.isAuthenticated()) {
            showNotification('Sign In Required', 'Please sign in to add items to cart', 'warning');
            showAuthModal('login');
            return { success: false };
        }

        try {
            const response = await fetch(`${API_URL}/cart`, {
                method: 'POST',
                headers: authAPI.getAuthHeaders(),
                body: JSON.stringify({
                    product_name: product.name,
                    product_category: product.category,
                    product_price: product.price,
                    product_image: product.image,
                    product_description: product.description,
                    quantity: 1
                })
            });

            const data = await response.json();
            if (data.success) {
                this.summary = data.summary;
                updateCartUI();
                showNotification('Added to Cart', `${product.name} has been added to your cart!`, 'success');
                await this.getCart(); // Refresh cart
            }
            return data;
        } catch (error) {
            console.error('Add to cart error:', error);
            return { success: false, message: 'Network error' };
        }
    }

    // Update item quantity
    async updateQuantity(itemId, quantity) {
        try {
            const response = await fetch(`${API_URL}/cart/${itemId}`, {
                method: 'PUT',
                headers: authAPI.getAuthHeaders(),
                body: JSON.stringify({ quantity })
            });

            const data = await response.json();
            if (data.success) {
                this.summary = data.summary;
                updateCartUI();
                await this.getCart(); // Refresh cart
            }
            return data;
        } catch (error) {
            console.error('Update quantity error:', error);
            return { success: false, message: 'Network error' };
        }
    }

    // Remove item from cart
    async removeItem(itemId) {
        try {
            const response = await fetch(`${API_URL}/cart/${itemId}`, {
                method: 'DELETE',
                headers: authAPI.getAuthHeaders()
            });

            const data = await response.json();
            if (data.success) {
                this.summary = data.summary;
                updateCartUI();
                showNotification('Item Removed', 'Item has been removed from your cart', 'success');
                await this.getCart(); // Refresh cart
            }
            return data;
        } catch (error) {
            console.error('Remove item error:', error);
            return { success: false, message: 'Network error' };
        }
    }

    // Clear cart
    async clearCart() {
        try {
            const response = await fetch(`${API_URL}/cart`, {
                method: 'DELETE',
                headers: authAPI.getAuthHeaders()
            });

            const data = await response.json();
            if (data.success) {
                this.cart = [];
                this.summary = { total_items: 0, total_quantity: 0, total_price: 0 };
                updateCartUI();
                showNotification('Cart Cleared', 'All items have been removed from your cart', 'success');
            }
            return data;
        } catch (error) {
            console.error('Clear cart error:', error);
            return { success: false, message: 'Network error' };
        }
    }
}

// Initialize cart API
const cartAPI = new CartAPI();

// ============================================
// CART UI FUNCTIONS
// ============================================

// Update cart badge and button
function updateCartUI() {
    const cartBtn = document.getElementById('cartButton');
    const cartBadge = document.getElementById('cartBadge');

    if (cartBtn && cartBadge) {
        const count = cartAPI.summary.total_items || 0;
        cartBadge.textContent = count;
        cartBadge.style.display = count > 0 ? 'flex' : 'none';
    }
}

// Show cart modal
async function showCartModal() {
    if (!authAPI.isAuthenticated()) {
        showNotification('Sign In Required', 'Please sign in to view your cart', 'warning');
        showAuthModal('login');
        return;
    }

    // Get latest cart data
    await cartAPI.getCart();

    const modal = document.createElement('div');
    modal.className = 'modal-overlay cart-modal';
    modal.innerHTML = `
        <div class="modal-container modal-large">
            <div class="modal-header">
                <h3 class="modal-title">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M3 3H5L7 13H17L19 5H7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        <circle cx="8" cy="17" r="1" fill="currentColor"/>
                        <circle cx="16" cy="17" r="1" fill="currentColor"/>
                    </svg>
                    Shopping Cart (${cartAPI.summary.total_items} items)
                </h3>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
            <div class="modal-body">
                ${cartAPI.cart.length === 0 ? `
                    <div class="empty-state">
                        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style="color: var(--text-tertiary); margin-bottom: 1rem;">
                            <path d="M10 10H20L25 45H60L70 15H25" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                            <circle cx="30" cy="60" r="5" stroke="currentColor" stroke-width="3"/>
                            <circle cx="55" cy="60" r="5" stroke="currentColor" stroke-width="3"/>
                        </svg>
                        <h3 style="margin-bottom: 0.5rem;">Your cart is empty</h3>
                        <p style="color: var(--text-secondary);">Start adding eco-friendly products!</p>
                        <button class="btn-primary" style="margin-top: 1.5rem;" onclick="this.closest('.modal-overlay').remove(); scrollToSection('dashboard');">
                            Browse Products
                        </button>
                    </div>
                ` : `
                    <div class="cart-items-list">
                        ${cartAPI.cart.map(item => `
                            <div class="cart-item" data-item-id="${item.id}">
                                <div class="cart-item-image">
                                    <img src="${item.product_image}" alt="${item.product_name}" onerror="this.src='https://via.placeholder.com/100x100/10b981/ffffff?text=Eco'">
                                </div>
                                <div class="cart-item-details">
                                    <h4 class="cart-item-name">${item.product_name}</h4>
                                    <p class="cart-item-category">${item.product_category || 'Eco-Friendly'}</p>
                                    <p class="cart-item-price">$${parseFloat(item.product_price).toFixed(2)}</p>
                                </div>
                                <div class="cart-item-quantity">
                                    <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M4 8H12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                        </svg>
                                    </button>
                                    <span class="quantity-value">${item.quantity}</span>
                                    <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M8 4V12M4 8H12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                        </svg>
                                    </button>
                                </div>
                                <div class="cart-item-total">
                                    $${(parseFloat(item.product_price) * item.quantity).toFixed(2)}
                                </div>
                                <button class="cart-item-remove" onclick="removeCartItem(${item.id})">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M6 6L14 14M6 14L14 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    </svg>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="cart-summary-box">
                        <div class="cart-summary-row">
                            <span>Subtotal (${cartAPI.summary.total_quantity} items):</span>
                            <span class="cart-summary-value">$${parseFloat(cartAPI.summary.total_price).toFixed(2)}</span>
                        </div>
                        <div class="cart-summary-row">
                            <span>Shipping:</span>
                            <span class="cart-summary-value">Free</span>
                        </div>
                        <div class="cart-summary-divider"></div>
                        <div class="cart-summary-row cart-summary-total">
                            <span>Total:</span>
                            <span class="cart-summary-value">$${parseFloat(cartAPI.summary.total_price).toFixed(2)}</span>
                        </div>
                    </div>

                    <div class="cart-actions">
                        <button class="btn-outline" onclick="clearCartConfirm()">Clear Cart</button>
                        <button class="btn-primary btn-large" onclick="proceedToCheckout()">
                            <span>Proceed to Checkout</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7 10H13M13 10L10 7M13 10L10 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                            </svg>
                        </button>
                    </div>
                `}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        }
    });
}

// Update cart item quantity
async function updateCartItemQuantity(itemId, newQuantity) {
    if (newQuantity < 1) {
        removeCartItem(itemId);
        return;
    }

    await cartAPI.updateQuantity(itemId, newQuantity);

    // Close and reopen modal to refresh
    document.querySelector('.cart-modal')?.remove();
    showCartModal();
}

// Remove cart item
async function removeCartItem(itemId) {
    await cartAPI.removeItem(itemId);

    // Close and reopen modal to refresh
    document.querySelector('.cart-modal')?.remove();
    showCartModal();
}

// Clear cart with confirmation
function clearCartConfirm() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
        cartAPI.clearCart();
        document.querySelector('.cart-modal')?.remove();
    }
}

// Proceed to checkout
function proceedToCheckout() {
    showNotification('Checkout', 'Checkout functionality would be integrated here with payment gateway', 'info');
}

// Update addToCart function in product modal
window.addToCart = async function (productName) {
    const product = productDatabase.find(p => p.name === productName);
    if (product) {
        await cartAPI.addToCart(product);
        document.querySelector('.modal-overlay')?.remove();
    }
};

// Load cart when user logs in
const originalUpdateUIForAuthState = updateUIForAuthState;
updateUIForAuthState = function () {
    originalUpdateUIForAuthState();
    if (authAPI.isAuthenticated()) {
        cartAPI.getCart();
    }
};
