// ===== Datos correctos para entrar =====
const CORREO_CORRECTO = "admin@cinevault.io";
const CLAVE_CORRECTA = "admin2026";

// ===== Botón "Autocompletar" =====
document.getElementById("btnDemo").addEventListener("click", function () {
    document.getElementById("correo").value = CORREO_CORRECTO;
    document.getElementById("clave").value = CLAVE_CORRECTA;
});

// ===== muestra u oculta la clave =====
document.getElementById("btnOjo").addEventListener("click", function () {
    const clave = document.getElementById("clave");
    if (clave.type === "password") {
        clave.type = "text";
    } else {
        clave.type = "password";
    }
});

// ===== Iniciar sesión =====
document.getElementById("formLogin").addEventListener("submit", function (event) {
    event.preventDefault();   // evita que la página se recargue

    // 1. CAPTURAR lo que escribió la persona
    const correo = document.getElementById("correo").value.trim().toLowerCase();
    const clave = document.getElementById("clave").value;
    const mensaje = document.getElementById("mensaje");

    // 2. DECIDIR: ¿son los datos correctos?
    if (correo === CORREO_CORRECTO && clave === CLAVE_CORRECTA) {
        // 3. Guardar en el localStorage que ya inició sesión
        localStorage.setItem("usuarioActivo", correo);
        // 4. Ir a la página de inicio
        window.location.href = "../index.html";
    } else {
        // Datos incorrectos: no lo deja ingresar
        mensaje.textContent = "Correo o clave incorrectos. Inténtalo nuevamente.";
        mensaje.style.color = "#E50914";
    }
});