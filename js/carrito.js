document.addEventListener('DOMContentLoaded', renderCarrito);

function renderCarrito() {
  const container = document.getElementById('carrito-items');
  const summary = document.getElementById('carrito-summary');
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = '<p>Tu carrito está vacío. <a href="catalogo.html" style="color:var(--primary); font-weight:bold;">Ir al catálogo</a></p>';
    summary.innerHTML = '';
    return;
  }

  let total = 0;
  container.innerHTML = cart.map((item, index) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    return `
      <div class="cart-item">
        <div>
          <h3>${item.nombre}</h3>
          <p>$${item.precio.toLocaleString()} c/u</p>
        </div>
        <div style="display:flex; align-items:center; gap:0.6rem;">
          <button class="btn btn-outline" onclick="cambiarCantidad(${index}, -1)">-</button>
          <strong>${item.cantidad}</strong>
          <button class="btn btn-outline" onclick="cambiarCantidad(${index}, 1)">+</button>
          <span style="min-width:100px; text-align:right; font-weight:bold;">$${subtotal.toLocaleString()}</span>
          <button class="btn btn-danger" onclick="eliminarItem(${index})">X</button>
        </div>
      </div>
    `;
  }).join('');

  summary.innerHTML = `
    <h2>Total: $${total.toLocaleString()} MXN</h2>
    <div style="margin-top: 1rem; display:flex; gap:0.8rem; justify-content:flex-end;">
      <button class="btn btn-outline" onclick="vaciarCarrito()">Vaciar carrito</button>
      <button class="btn" onclick="finalizarCompra()">Finalizar compra</button>
    </div>
  `;
}

function cambiarCantidad(index, delta) {
  const cart = getCart();
  cart[index].cantidad += delta;
  if (cart[index].cantidad <= 0) cart.splice(index, 1);
  saveCart(cart);
  renderCarrito();
}

function eliminarItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCarrito();
}

function vaciarCarrito() {
  saveCart([]);
  renderCarrito();
}

function finalizarCompra() {
  alert('¡Gracias por tu compra! Tu pedido ha sido procesado.');
  vaciarCarrito();
}