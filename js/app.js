// =====================================
// APP.JS – INVENTARIO Y CARRITO
// Proyecto Ecommerce Cool Center
// =====================================

// Referencias al DOM
const productContainer = document.querySelector('.product-grid');
const cartList = document.getElementById('cartItems');
const totalSpan = document.getElementById('total');
const clearCartBtn = document.getElementById('clearCart');

// Carrito (arreglo)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ================================
// MOSTRAR PRODUCTOS EN PANTALLA
// ================================
function renderProducts(productList) {
  productContainer.innerHTML = '';

  productList.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('card');

 card.innerHTML = `
   <img src="${product.image}">
   <h4>${product.name}</h4>
   <p>${product.description}</p>
   <div class="price">$${product.price} MXN</div>

   <button onclick="addToCart(${product.id})">
     Agregar al carrito
   </button>

   <a href="contacto.html?producto=${encodeURIComponent(product.name)}"
      class="btn-link">
      Ver detalles
   </a>
 `;


    productContainer.appendChild(card);
  });
}

// ================================
// AGREGAR AL CARRITO
// ================================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);

  const item = cart.find(i => i.id === productId);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  Toastify({
    text: "Producto agregado al carrito",
    duration: 2000,
    gravity: "bottom",
    position: "right",
    backgroundColor: "#5b2cff"
  }).showToast();

  saveCart();
  renderCart();
}

// ================================
// MOSTRAR CARRITO
// ================================
function renderCart() {
  cartList.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name} x${item.quantity}
      <button onclick="removeFromCart(${item.id})">❌</button>
    `;

    cartList.appendChild(li);
  });

  totalSpan.textContent = total;
}

// ================================
// ELIMINAR PRODUCTO DEL CARRITO
// ================================
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
}

// ================================
// VACIAR CARRITO
// ================================
clearCartBtn.addEventListener('click', () => {
  cart = [];
  saveCart();
  renderCart();
});

// ================================
// GUARDAR CARRITO EN LOCALSTORAGE
// ================================
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ================================
// INICIALIZAR
// ================================
renderProducts(products);
renderCart();

