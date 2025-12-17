// =====================================
// SEARCH.JS – BÚSQUEDA EN TIEMPO REAL (AJAX)
// Proyecto Ecommerce Cool Center
// =====================================

// Referencia al input de búsqueda
const searchInput = document.getElementById('searchInput');

// Evento para detectar escritura en tiempo real
searchInput.addEventListener('keyup', () => {
  const searchTerm = searchInput.value.toLowerCase();

  // Simulación de búsqueda AJAX (sin recargar la página)
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.brand.toLowerCase().includes(searchTerm)
  );

  // Mostrar solo los productos filtrados
  renderProducts(filteredProducts);
});

