document.addEventListener('DOMContentLoaded', async () => {
  const container = document.getElementById('destacados-grid');
  if (!container) return;

  const productos = await fetchProductos();
  const destacados = productos.filter(p => p.destacado);

  container.innerHTML = destacados.map(p => `
    <article class="card">
      <img src="${p.imagen}" alt="${p.nombre}">
      <div class="card-body">
        <span class="badge">${p.categoria}</span>
        <h3>${p.nombre}</h3>
        <p class="price">$${p.precio.toLocaleString()} MXN</p>
        <div class="card-actions">
          <a href="producto.html?id=${p.id}" class="btn btn-outline">Ver detalle</a>
          <button class="btn" onclick='addToCart(${JSON.stringify(p)})'>Agregar</button>
        </div>
      </div>
    </article>
  `).join('');
});