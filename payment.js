// ============================================
// PAYMENT PAGE FUNCTIONALITY
// ============================================

// Parse price string to number
function parsePrice(priceString) {
    return parseInt(priceString.replace(/[₹,]/g, ''));
}

// Format number to price string
function formatPrice(number) {
    return `₹${number.toLocaleString('en-IN')}`;
}

// Select payment method
function selectPaymentMethod(method) {
    const codCard = document.getElementById('cod-card');
    const cardCard = document.getElementById('card-card');
    const codForm = document.getElementById('cod-form');
    const cardForm = document.getElementById('card-form');

    if (method === 'cod') {
        codCard.classList.add('active');
        cardCard.classList.remove('active');
        codForm.style.display = 'block';
        cardForm.style.display = 'none';
    } else {
        cardCard.classList.add('active');
        codCard.classList.remove('active');
        cardForm.style.display = 'block';
        codForm.style.display = 'none';
    }
}

// Load order summary
function loadOrderSummary() {
    const cart = getCart();
    const summaryItems = document.getElementById('summary-items');
    const summaryTotal = document.getElementById('summary-total-amount');

    if (cart.length === 0) {
        summaryItems.innerHTML = '<p style="color: #aaa; text-align: center;">No items in cart</p>';
        summaryTotal.textContent = '₹0';
        return;
    }

    // Display cart items
    summaryItems.innerHTML = cart.map(item => `
    <div class="summary-item">
      <span>${item.name} x ${item.quantity}</span>
      <span>${formatPrice(parsePrice(item.price) * item.quantity)}</span>
    </div>
  `).join('');

    // Calculate total
    const total = cart.reduce((sum, item) => {
        return sum + (parsePrice(item.price) * item.quantity);
    }, 0);

    summaryTotal.textContent = formatPrice(total);
}

// Handle form submission
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('payment.html')) {
        loadOrderSummary();

        const codForm = document.getElementById('codForm');
        if (codForm) {
            codForm.addEventListener('submit', (e) => {
                e.preventDefault();

                // Get form data
                const name = document.getElementById('customerName').value;
                const phone = document.getElementById('customerPhone').value;
                const city = document.getElementById('customerCity').value;
                const country = document.getElementById('customerCountry').value;
                const address = document.getElementById('customerAddress').value;
                const notes = document.getElementById('orderNotes').value;

                // Get cart items
                const cart = getCart();

                if (cart.length === 0) {
                    alert('Your cart is empty!');
                    return;
                }

                // Calculate total
                const total = cart.reduce((sum, item) => {
                    return sum + (parsePrice(item.price) * item.quantity);
                }, 0);

                // Format order details for WhatsApp
                let orderMessage = `🛍️ *NEW ORDER FROM ZELORA*\n\n`;
                orderMessage += `👤 *Customer Details:*\n`;
                orderMessage += `Name: ${name}\n`;
                orderMessage += `Phone: ${phone}\n`;
                orderMessage += `City: ${city}\n`;
                orderMessage += `Country: ${country}\n`;
                orderMessage += `Address: ${address}\n\n`;

                orderMessage += `📦 *Order Items:*\n`;
                cart.forEach((item, index) => {
                    orderMessage += `${index + 1}. ${item.name}\n`;
                    orderMessage += `   Category: ${item.category}\n`;
                    orderMessage += `   Price: ${item.price}\n`;
                    orderMessage += `   Quantity: ${item.quantity}\n`;
                    orderMessage += `   Subtotal: ${formatPrice(parsePrice(item.price) * item.quantity)}\n\n`;
                });

                orderMessage += `💰 *Total Amount: ${formatPrice(total)}*\n\n`;

                if (notes) {
                    orderMessage += `📝 *Special Instructions:*\n${notes}\n\n`;
                }

                orderMessage += `✅ Payment Method: Cash on Delivery`;

                // Encode message for WhatsApp URL
                const encodedMessage = encodeURIComponent(orderMessage);
                const whatsappNumber = '923426271198'; // Format: country code + number (without +)
                const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

                // Open WhatsApp
                window.open(whatsappURL, '_blank');

                // Clear cart
                localStorage.removeItem('zeloraCart');
                updateCartCount();

                // Show success message
                alert('✅ Your order has been submitted!\n\nYou will be redirected to WhatsApp to complete your order.');

                // Redirect to home page after a short delay
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            });
        }
    }
});
