let todosLosProductos = [];

document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('catalogo-grid');
  const searchInput = document.getElementById('search-input');
  const categorySelect = document.getElementById('category-select');

  todosLosProductos = await fetchProductos();
  renderCatalogo(todosLosProductos);

  function filtrar() {
    const texto = searchInput.value.toLowerCase();
    const categoria = categorySelect.value;

    const filtrados = todosLosProductos.filter(p => {
      const coincideTexto = p.nombre.toLowerCase().includes(texto) || p.descripcion.toLowerCase().includes(texto);
      const coincideCat = categoria === 'todas' || p.categoria === categoria;
      return coincideTexto && coincideCat;
    });

    renderCatalogo(filtrados);
  }

  searchInput.addEventListener('input', filtrar);
  categorySelect.addEventListener('change', filtrar);
});

function renderCatalogo(lista) {
  const grid = document.getElementById('catalogo-grid');
  if (lista.length === 0) {
    grid.innerHTML = '<p>No se encontraron productos con esos filtros.</p>';
    return;
  }

  grid.innerHTML = lista.map(p => `
    <article class="card">
      <img src="${p.imagen}" alt="${p.nombre}">
      <div class="card-body">
        <span class="badge">${p.categoria}</span>
        <h3>${p.nombre}</h3>
        <p class="price">$${p.precio.toLocaleString()} MXN</p>
        <div class="card-actions">
          <a href="producto.html?id=${p.id}" class="btn btn-outline">Detalle</a>
          <button class="btn" onclick='addToCart(${JSON.stringify(p)})'>+ Carrito</button>
        </div>
      </div>
    </article>
  `).join('');
}