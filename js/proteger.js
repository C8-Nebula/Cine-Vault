// Protege la página de administrador.

// Revisa si hay sesión; si no, manda al login
function revisarSesion() {
    if (localStorage.getItem("usuarioActivo") === null) {
        window.location.replace("login.html");
    }
}

// 1. Revisa al abrir la página
revisarSesion();

// 2. Revisa también al volver con las flechas (atrás / adelante)
window.addEventListener("pageshow", revisarSesion);

// 3. Botón "Cerrar sesión"
document.addEventListener("DOMContentLoaded", function () {
    const btnSalir = document.getElementById("btnSalir");
    if (btnSalir) {
        btnSalir.addEventListener("click", function () {
            localStorage.removeItem("usuarioActivo");   // borra la sesión
            window.location.replace("login.html");      // va al login
        });
    }
});