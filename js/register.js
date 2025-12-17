// ================================
// REGISTER.JS – REGISTRO USUARIO
// ================================

const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const hashedPassword = btoa(password); // encriptado simple

  const transaction = db.transaction("users", "readwrite");
  const store = transaction.objectStore("users");

  store.add({
    name,
    email,
    password: hashedPassword
  });

  Toastify({
    text: "Registro exitoso ✅",
    duration: 3000,
    gravity: "top",
    position: "right",
    style: {
      background: "#2a5298"
    }
  }).showToast();

  setTimeout(() => {
    window.location.href = "login.html";
  }, 2000);
});
