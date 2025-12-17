// ================================
// CONTACTO.JS – FORMULARIO CONTACTO
// ================================

const form = document.getElementById('contactForm');
const messageInput = document.getElementById('message');

// Obtener producto desde la URL
const params = new URLSearchParams(window.location.search);
const productName = params.get('producto');

// Si viene un producto, autocompletar mensaje
if (productName) {
  messageInput.value = `Hola, me gustaría recibir más información sobre el producto: ${productName}`;
}

// Envío del formulario
form.addEventListener('submit', (e) => {
  e.preventDefault();

  alert('Mensaje enviado correctamente ✅');

  form.reset();
});
