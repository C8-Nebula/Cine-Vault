// Protege la página de administrador.
// Si no hay sesión iniciada, manda a la persona al login.

const usuario = localStorage.getItem("usuarioActivo");

if (usuario === null) {
    alert("Debes iniciar sesión como administrador.");
    window.location.href = "login.html";
    }