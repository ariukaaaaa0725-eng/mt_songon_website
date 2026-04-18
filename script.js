const products = [
  {id:1, name:'Sunset Tote', cat:'bags', icon:'👜', price:89, original:120, discount:25},
  {id:2, name:'Runner X Pro', cat:'shoes', icon:'👟', price:135},
  {id:3, name:'Gold Hoop Set', cat:'accessories', icon:'💍', price:42, original:60, discount:30},
  {id:4, name:'Linen Blazer', cat:'clothing', icon:'🧥', price:195, original:240, discount:18},
  {id:5, name:'Mini Crossbody', cat:'bags', icon:'👛', price:67},
  {id:6, name:'Platform Heel', cat:'shoes', icon:'👠', price:110, original:150, discount:26},
  {id:7, name:'Silk Scarf', cat:'accessories', icon:'🧣', price:55},
  {id:8, name:'Crop Cardigan', cat:'clothing', icon:'🧶', price:78, original:100, discount:22},
];

let cart = [];
let filter = 'all';


// =========================
// 🔥 GO TO PRODUCT PAGE
// =========================
function goToCard(id) {
  window.location.href = `components/card/card.html?id=${id}`;
}


// =========================
// 🔥 TOAST MESSAGE
// =========================
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}


// =========================
// 🔥 RENDER PRODUCTS
// =========================
function renderProducts() {
  const grid = document.getElementById('products-grid');
  const list = filter === 'all'
    ? products
    : products.filter(p => p.cat === filter);

  grid.innerHTML = list.map(p => `
    <div class="card" onclick="goToCard(${p.id})">
      
      <div class="card-img">${p.icon}</div>

      ${p.discount ? `<div class="discount">-${p.discount}%</div>` : ''}

      <div class="card-body">
        <div class="stars">★★★★★</div>
        <h3>${p.name}</h3>
        <span class="price">$${p.price}</span>
        ${p.original ? `<span class="original">$${p.original}</span>` : ''}
      </div>

      <button class="card-add" onclick="event.stopPropagation(); addToCart(${p.id})">
        +
      </button>

    </div>
  `).join('');
}


// =========================
// 🔥 ADD TO CART
// =========================
function addToCart(id) {
  const p = products.find(x => x.id === id);

  const existing = cart.find(x => x.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({...p, qty: 1});
  }

  updateCart();
  showToast(`${p.icon} ${p.name} added to cart!`);
}


// =========================
// 🔥 REMOVE FROM CART
// =========================
function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
}


// =========================
// 🔥 UPDATE CART BADGE
// =========================
function updateCart() {
  const total = cart.reduce((sum, x) => sum + x.qty, 0);

  const badge = document.getElementById('cart-badge');
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';

  renderCartItems();
}


// =========================
// 🔥 CART RENDER
// =========================
function renderCartItems() {
  const el = document.getElementById('cart-items');

  if (cart.length === 0) {
    el.innerHTML = `
      <div class="empty-cart">
        🛒<br>
        your cart is empty<br>
        <small>add some items to get started</small>
      </div>
    `;
    return;
  }

  const subtotal = cart.reduce((sum, x) => sum + x.price * x.qty, 0);

  el.innerHTML = cart.map(x => `
    <div class="cart-item">
      <div class="cart-item-icon">${x.icon}</div>

      <div class="cart-item-info">
        <div class="cart-item-name">
          ${x.name}
          ${x.qty > 1 ? `<small style="color:var(--muted)">×${x.qty}</small>` : ''}
        </div>

        <div class="cart-item-price">
          $${x.price * x.qty}
        </div>
      </div>

      <span class="cart-remove" onclick="removeFromCart(${x.id})">✕</span>
    </div>
  `).join('') + `
    <div class="cart-total">
      <span>subtotal</span>
      <span>$${subtotal}</span>
    </div>

    <button class="checkout-btn" onclick="showToast('🎉 redirecting to checkout...')">
      checkout →
    </button>
  `;
}


// =========================
// 🔥 CART OPEN / CLOSE
// =========================
function openCart() {
  document.getElementById('cart-panel').classList.add('open');
  document.getElementById('overlay').classList.add('show');
  renderCartItems();
}

function closeCart() {
  document.getElementById('cart-panel').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}


// =========================
// 🔥 CATEGORY FILTER
// =========================
document.querySelectorAll('.cat').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');

    filter = btn.dataset.cat;
    renderProducts();
  });
});


// =========================
// 🔥 EVENT LISTENERS
// =========================
document.getElementById('cart-btn').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
document.getElementById('overlay').addEventListener('click', closeCart);


// =========================
// 🔥 INIT
// =========================
renderProducts();