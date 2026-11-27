document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('detalle-container');
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));

  const productos = await fetchProductos();
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    window.location.href = '404.html';
    return;
  }

  container.innerHTML = `
    <div class="product-detail">
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <div>
        <span class="badge">${producto.categoria}</span>
        <h1 style="margin: 0.5rem 0;">${producto.nombre}</h1>
        <p class="price" style="font-size: 1.6rem; margin-bottom: 1rem;">$${producto.precio.toLocaleString()} MXN</p>
        <p style="margin-bottom: 1.5rem;">${producto.descripcion}</p>
        <div style="display: flex; gap: 1rem;">
          <button class="btn" id="btn-add-detail">Agregar al carrito</button>
          <a href="catalogo.html" class="btn btn-outline">Volver al catálogo</a>
        </div>
      </div>
    </div>
  `;

  document.getElementById('btn-add-detail').addEventListener('click', () => addToCart(producto));
});