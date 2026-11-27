document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCartCount();
});

// Modo Oscuro
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  const btnTheme = document.getElementById('theme-toggle');
  if (btnTheme) {
    btnTheme.textContent = savedTheme === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
    btnTheme.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      btnTheme.textContent = next === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
    });
  }
}

// Funciones globales del Carrito
function getCart() {
  return JSON.parse(localStorage.getItem('carrito')) || [];
}

function saveCart(cart) {
  localStorage.setItem('carrito', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(producto) {
  const cart = getCart();
  const existing = cart.find(item => item.id === producto.id);
  if (existing) {
    existing.cantidad += 1;
  } else {
    cart.push({ ...producto, cantidad: 1 });
  }
  saveCart(cart);
  alert(`"${producto.nombre}" agregado al carrito.`);
}

function updateCartCount() {
  const badge = document.getElementById('cart-count');
  if (badge) {
    const totalItems = getCart().reduce((sum, item) => sum + item.cantidad, 0);
    badge.textContent = totalItems;
  }
}

// Cargar productos desde JSON
async function fetchProductos() {
  const res = await fetch('data/productos.json');
  return await res.json();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('SW registrado:', reg.scope))
      .catch(err => console.error('Error al registrar SW:', err));
  });
}

