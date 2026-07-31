document
  .getElementById("loginForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    if (usuario === "ceo" && password === "majestic2026") {
      window.location.href = "index.html";
    } else {
      alert("Usuario o contraseña incorrectos.");
    }
  });
