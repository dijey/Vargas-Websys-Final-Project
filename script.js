// Load the products defined in part 1
let cart = [];

const productList = document.getElementById('product-list');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

// 1. Render Products to Page
function displayProducts() {
    productList.innerHTML = products.map(product => {
        const inCart = cart.find(item => item.id === product.id);
        return `
            <div class="product-card">
                <div class="product-img">${product.img}</div>
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <button 
                    onclick="addToCart(${product.id})" 
                    class="btn-add" 
                    ${inCart ? 'disabled' : ''}>
                    ${inCart ? 'Already in Cart' : 'Add to Cart'}
                </button>
            </div>
        `;
    }).join('');
}

// 2. Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push({ ...product, quantity: 1 });
    updateUI();
}

// 3. Change Quantity
function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateUI();
        }
    }
}

// 4. Remove Item
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateUI();
}

// 5. Update UI (Cart list, Total, Buttons)
function updateUI() {
    // Update Cart List
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    $${item.price} x ${item.quantity} = $${item.price * item.quantity}
                </div>
                <div class="qty-btns">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="btn-remove" onclick="removeFromCart(${item.id})">&times;</button>
                </div>
            </div>
        `).join('');
    }

    // Update Totals
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    cartTotal.innerText = total;
    cartCount.innerText = count;

    // Refresh product list to disable/enable "Add to Cart" buttons
    displayProducts();
}

// 6. Clear Cart
document.getElementById('clear-cart').addEventListener('click', () => {
    cart = [];
    updateUI();
});

// 7. Checkout (Optional requirement)
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length > 0) {
        alert('Order Successful! Total: $${cartTotal.innerText}');
        cart = [];
        updateUI();
    } else {
        alert("Your cart is empty!");
    }
});

// Initial Load
displayProducts();