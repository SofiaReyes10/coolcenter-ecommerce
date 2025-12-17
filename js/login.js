// ================================
// LOGIN.JS – INICIO DE SESIÓN
// ================================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const hashedPassword = btoa(password);

  const transaction = db.transaction("users", "readonly");
  const store = transaction.objectStore("users");

  const request = store.get(email);

  request.onsuccess = () => {
    const user = request.result;

    if (user && user.password === hashedPassword) {
      Toastify({
        text: "Login exitoso ✅",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
          background: "#2a5298"
        }
      }).showToast();

      setTimeout(() => {
        window.location.href = "index.html";
      }, 2000);
    } else {
      Toastify({
        text: "Usuario o contraseña incorrectos ❌",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
          background: "#d9534f"
        }
      }).showToast();
    }
  };
});
