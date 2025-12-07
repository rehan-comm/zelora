// Filter Drop Down Button
function toggleFilter() {
  const menu = document.getElementById('filterMenu');
  const btn = document.querySelector('.filter-btn');
  menu.classList.toggle('show');
  btn.classList.toggle('active');
}

document.addEventListener('click', function (e) {
  if (e.target && e.target.closest('.filter-container') === null && document.getElementById('filterMenu')) {
    document.getElementById('filterMenu').classList.remove('show');
    const btn = document.querySelector('.filter-btn');
    if (btn) btn.classList.remove('active');
  }
});

// Product Database
const products = [
  { id: 1, name: "Aurum Heels", category: "Women • Footwear", price: "₹18,999", oldPrice: "₹32,999", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800", badge: "New" },
  { id: 2, name: "Emperor Gold", category: "Men • Watches", price: "₹89,999", oldPrice: "₹1,49,999", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800", badge: "Limited" },
  { id: 3, name: "Noir Royale", category: "Women • Bags", price: "₹42,500", oldPrice: "₹68,000", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800", badge: "Best Seller" },
  { id: 4, name: "Lumina Shades", category: "Unisex • Accessories", price: "₹9,999", oldPrice: "₹19,999", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800", badge: "Sale" },
  { id: 5, name: "Premium Formal Shirt", category: "Men • Clothing", price: "₹3,499", oldPrice: "₹5,999", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800", badge: "New" },
  { id: 6, name: "Classic Denim Jeans", category: "Men • Clothing", price: "₹4,999", oldPrice: "₹7,999", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800", badge: "Best Seller" },
  { id: 7, name: "Casual Cotton Shirt", category: "Men • Clothing", price: "₹2,499", oldPrice: "₹4,499", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800", badge: "Sale" },
  { id: 8, name: "Slim Fit Chinos", category: "Men • Clothing", price: "₹3,999", oldPrice: "₹6,499", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800", badge: "New" },
  { id: 9, name: "Premium Embroidered Shalwar Kameez", category: "Men • Traditional Wear", price: "₹5,999", oldPrice: "₹8,999", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800", badge: "Best Seller" },
  { id: 10, name: "Classic White Kurta Shalwar", category: "Men • Traditional Wear", price: "₹3,499", oldPrice: "₹5,499", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800", badge: "New" },
  { id: 11, name: "Fancy Waistcoat Shalwar Suit", category: "Men • Traditional Wear", price: "₹8,999", oldPrice: "₹12,999", image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800", badge: "Premium" },
  { id: 12, name: "Cotton Casual Kameez Shalwar", category: "Men • Traditional Wear", price: "₹2,999", oldPrice: "₹4,999", image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=800", badge: "Sale" },
  { id: 13, name: "Elegant Formal Blouse", category: "Women • Clothing", price: "₹2,999", oldPrice: "₹4,999", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800", badge: "New" },
  { id: 14, name: "High Waist Palazzo Pants", category: "Women • Clothing", price: "₹3,499", oldPrice: "₹5,499", image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800", badge: "Best Seller" },
  { id: 15, name: "Casual Cotton Top", category: "Women • Clothing", price: "₹1,999", oldPrice: "₹3,499", image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=800", badge: "Sale" },
  { id: 16, name: "Designer Wide Leg Trousers", category: "Women • Clothing", price: "₹4,499", oldPrice: "₹6,999", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800", badge: "New" },
  { id: 17, name: "Premium Embroidered Shalwar Kameez", category: "Women • Traditional Wear", price: "₹6,999", oldPrice: "₹9,999", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800", badge: "Best Seller" },
  { id: 18, name: "Classic White Kurta Set", category: "Women • Traditional Wear", price: "₹4,499", oldPrice: "₹6,499", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800", badge: "New" },
  { id: 19, name: "Designer Kameez with Dupatta", category: "Women • Traditional Wear", price: "₹8,999", oldPrice: "₹12,999", image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800", badge: "Premium" },
  { id: 20, name: "Kids Casual T-Shirt", category: "Kids • Clothing", price: "₹999", oldPrice: "₹1,499", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800", badge: "New" },
  { id: 21, name: "Kids Denim Shorts", category: "Kids • Clothing", price: "₹1,499", oldPrice: "₹2,499", image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800", badge: "Best Seller" },
  { id: 22, name: "Kids Cotton Dress", category: "Kids • Clothing", price: "₹1,799", oldPrice: "₹2,999", image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800", badge: "Sale" },
  { id: 23, name: "Kids Track Pants", category: "Kids • Clothing", price: "₹1,299", oldPrice: "₹1,999", image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e3?w=800", badge: "New" },
  { id: 24, name: "Kids Embroidered Kurta Shalwar", category: "Kids • Traditional Wear", price: "₹2,999", oldPrice: "₹4,499", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800", badge: "Best Seller" },
  { id: 25, name: "Kids White Kameez Set", category: "Kids • Traditional Wear", price: "₹1,999", oldPrice: "₹2,999", image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800", badge: "New" },
  { id: 26, name: "Kids Fancy Waistcoat Suit", category: "Kids • Traditional Wear", price: "₹3,999", oldPrice: "₹5,999", image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800", badge: "Premium" }
];

// Search Functionality
document.addEventListener('DOMContentLoaded', () => {
  const searchForms = document.querySelectorAll('form[role="search"]');
  searchForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="search"]');
      const query = input.value.trim();
      if (query) window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    });
  });

  if (window.location.pathname.includes('search.html')) {
    const params = new URLSearchParams(window.location.search);
    const query = params.get('q');
    const resultsContainer = document.getElementById('search-results');
    const searchTitle = document.getElementById('search-title');

    if (query) {
      searchTitle.textContent = `Search Results for "${query}"`;
      const lowerQuery = query.toLowerCase();
      const filteredProducts = products.filter(product => product.name.toLowerCase().includes(lowerQuery) || product.category.toLowerCase().includes(lowerQuery));

      if (filteredProducts.length > 0) {
        resultsContainer.innerHTML = filteredProducts.map(product => `
          <div class="product-card">
            <div class="badge">${product.badge}</div>
            <div class="product-image"><img src="${product.image}" alt="${product.name}"></div>
            <div class="product-info">
              <div class="category">${product.category}</div>
              <h2 class="product-name">${product.name}</h2>
              <div class="price-container">
                <span class="current-price">${product.price}</span>
                <span class="old-price">${product.oldPrice}</span>
              </div>
              <div class="buttons">
                <button class="btn btn-primary">Add to Cart</button>
                <button class="btn btn-secondary"><i class="ri-heart-2-line"></i></button>
              </div>
            </div>
          </div>
        `).join('');
      } else {
        resultsContainer.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 50px;">
            <h2 style="color: #d4af37; font-family: 'Cormorant Garamond', serif;">Product Not Available</h2>
            <p style="color: #aaa;">We couldn't find any matches for "${query}". Try searching for something else.</p>
          </div>
        `;
      }
    } else {
      searchTitle.textContent = "Please enter a search term";
    }
  }
});

// ============================================
// SHOPPING CART FUNCTIONALITY
// ============================================

// Get cart from localStorage
function getCart() {
  const cart = localStorage.getItem('zeloraCart');
  return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem('zeloraCart', JSON.stringify(cart));
  updateCartCount();
}

// Update cart count in navbar
function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElements = document.querySelectorAll('.cart-count');
  cartCountElements.forEach(element => {
    element.textContent = totalItems;
  });
}

// Add product to cart
function addToCart(productData) {
  const cart = getCart();

  // Check if product already exists in cart
  const existingProductIndex = cart.findIndex(item => item.id === productData.id);

  if (existingProductIndex > -1) {
    // Product exists, increase quantity
    cart[existingProductIndex].quantity += 1;
  } else {
    // New product, add to cart
    cart.push({
      id: productData.id,
      name: productData.name,
      category: productData.category,
      price: productData.price,
      image: productData.image,
      quantity: 1
    });
  }

  saveCart(cart);

  // Show feedback to user
  showCartNotification(`${productData.name} added to cart!`);
}

// Remove product from cart
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
}

// Update product quantity in cart
function updateQuantity(productId, quantity) {
  const cart = getCart();
  const productIndex = cart.findIndex(item => item.id === productId);

  if (productIndex > -1) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      cart[productIndex].quantity = quantity;
      saveCart(cart);
    }
  }
}

// Show cart notification
function showCartNotification(message) {
  // Remove existing notification if any
  const existingNotification = document.querySelector('.cart-notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification
  const notification = document.createElement('div');
  notification.className = 'cart-notification';
  notification.textContent = message;
  document.body.appendChild(notification);

  // Show notification
  setTimeout(() => notification.classList.add('show'), 10);

  // Hide and remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Initialize cart functionality on page load
document.addEventListener('DOMContentLoaded', () => {
  // Update cart count on page load
  updateCartCount();

  // Add click event to all "Add to Cart" buttons
  const addToCartButtons = document.querySelectorAll('.btn-primary');
  addToCartButtons.forEach(button => {
    // Skip if button is not "Add to Cart" button
    if (button.textContent.trim() !== 'Add to Cart') return;

    button.addEventListener('click', (e) => {
      e.preventDefault();

      // Get product card
      const productCard = button.closest('.product-card');
      if (!productCard) return;

      // Extract product data from card
      const productName = productCard.querySelector('.product-name')?.textContent;
      const productCategory = productCard.querySelector('.category')?.textContent;
      const productPrice = productCard.querySelector('.current-price')?.textContent;
      const productImage = productCard.querySelector('.product-image img')?.src;

      // Find product in database to get ID
      const product = products.find(p => p.name === productName);

      if (product) {
        addToCart({
          id: product.id,
          name: productName,
          category: productCategory,
          price: productPrice,
          image: productImage
        });
      }
    });
  });

  // Make cart icon clickable
  const cartIcons = document.querySelectorAll('.ri-shopping-bag-2-fill');
  cartIcons.forEach(icon => {
    icon.style.cursor = 'pointer';
    icon.addEventListener('click', () => {
      window.location.href = 'cart.html';
    });
  });
});