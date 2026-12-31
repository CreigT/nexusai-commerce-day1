// AI Commerce Store - Client Logic
document.addEventListener('DOMContentLoaded', () => {
  const config = window.STORE_CONFIG;
  if (!config) return;

  // Populate dynamic content
  document.getElementById('store-name').textContent = config.storeName;
  document.getElementById('tagline').textContent = config.tagline;
  document.getElementById('hero-description').textContent = config.description;
  document.querySelector('.hero-image').src = config.heroImage;

  // Render Products
  const productsGrid = document.getElementById('products-grid');
  config.products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      ${product.premium ? '<span class="premium-badge">PRO</span>' : ''}
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">$${product.price}</div>
        <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });

  // Render Pricing / Paywall
  const pricingGrid = document.getElementById('pricing-grid');
  config.pricing.forEach(tier => {
    const card = document.createElement('div');
    card.className = `pricing-card ${tier.highlighted ? 'highlighted' : ''}`;
    card.innerHTML = `
      <h3>${tier.name}</h3>
      <div class="price-large">$${tier.price}<span>/${tier.period}</span></div>
      <ul class="features">
        ${tier.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <a href="${tier.price === 0 ? '#' : config.stripeLink}" class="btn ${tier.highlighted ? 'btn-primary' : 'btn-secondary'}">${tier.cta}</a>
    `;
    pricingGrid.appendChild(card);
  });

  // Cart Logic
  let cart = [];
  const cartModal = document.getElementById('cart-modal');
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const product = config.products.find(p => p.id === id);
      if (product) {
        cart.push(product);
        updateCart();
        alert(`${product.name} added to cart!`);
      }
    });
  });

  document.getElementById('cart-btn').addEventListener('click', () => {
    cartModal.classList.add('active');
    updateCart();
  });

  document.getElementById('close-cart').addEventListener('click', () => {
    cartModal.classList.remove('active');
  });

  function updateCart() {
    if (cart.length === 0) {
      cartItems.innerHTML = '<p>Your cart is empty.</p>';
      cartTotal.textContent = '$0';
      return;
    }
    cartItems.innerHTML = cart.map(item => `
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee;">
        <span>${item.name}</span>
        <span>$${item.price}</span>
      </div>
    `).join('');
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = `$${total}`;
  }

  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return alert('Cart is empty');
    window.location.href = config.stripeLink;
  });

  // Agents list (static for demo)
  const agents = [
    "CEO Agent", "Product Research Agent", "Pricing Agent",
    "Marketing Agent", "Customer Support Agent", "Inventory Agent",
    "Finance Agent", "Compliance Agent"
  ];
  const agentsGrid = document.getElementById('agents-grid');
  agents.forEach(agent => {
    const div = document.createElement('div');
    div.className = 'agent-card';
    div.innerHTML = `<strong>${agent}</strong><small>Autonomous 24/7</small>`;
    agentsGrid.appendChild(div);
  });
});