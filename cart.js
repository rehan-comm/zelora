// ============================================
// CART PAGE FUNCTIONALITY
// ============================================

// Parse price string to number
function parsePrice(priceString) {
  return parseInt(priceString.replace(/[₹,]/g, ''));
}

// Format number to price string
function formatPrice(number) {
  return `₹${number.toLocaleString('en-IN')}`;
}

// Render cart items
function renderCart() {
  const cart = getCart();
  const cartItemsContainer = document.getElementById('cart-items-container');
  const emptyCartMessage = document.getElementById('empty-cart-message');
  const cartSummary = document.getElementById('cart-summary');

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '';
    emptyCartMessage.style.display = 'block';
    cartSummary.style.display = 'none';
    return;
  }

  emptyCartMessage.style.display = 'none';
  cartSummary.style.display = 'block';

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item" data-product-id="${item.id}">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h3 class="cart-item-name">${item.name}</h3>
        <p class="cart-item-category">${item.category}</p>
        <p class="cart-item-price">${item.price}</p>
      </div>
      <div class="cart-item-quantity">
        <button class="qty-btn qty-minus" onclick="changeQuantity(${item.id}, -1)">
          <i class="ri-subtract-line"></i>
        </button>
        <span class="qty-value">${item.quantity}</span>
        <button class="qty-btn qty-plus" onclick="changeQuantity(${item.id}, 1)">
          <i class="ri-add-line"></i>
        </button>
      </div>
      <div class="cart-item-total">
        <p class="item-total-price">${formatPrice(parsePrice(item.price) * item.quantity)}</p>
        <button class="btn-remove" onclick="removeItem(${item.id})">
          <i class="ri-delete-bin-line"></i> Remove
        </button>
      </div>
    </div>
  `).join('');

  updateCartTotal();
}

// Update cart total
function updateCartTotal() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => {
    return sum + (parsePrice(item.price) * item.quantity);
  }, 0);

  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('cart-total').textContent = formatPrice(subtotal);
}

// Change quantity
function changeQuantity(productId, change) {
  const cart = getCart();
  const product = cart.find(item => item.id === productId);

  if (product) {
    const newQuantity = product.quantity + change;
    if (newQuantity > 0) {
      updateQuantity(productId, newQuantity);
      renderCart();
    } else {
      removeItem(productId);
    }
  }
}

// Remove item
function removeItem(productId) {
  if (confirm('Are you sure you want to remove this item from cart?')) {
    removeFromCart(productId);
    renderCart();
  }
}

// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.pathname.includes('cart.html')) {
    renderCart();

    // Add checkout button functionality
    const checkoutBtn = document.querySelector('.btn-checkout');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        const cart = getCart();
        if (cart.length > 0) {
          window.location.href = 'payment.html';
        } else {
          alert('Your cart is empty!');
        }
      });
    }
  }
});
