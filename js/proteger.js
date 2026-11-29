// Si alguien oprime una película sin haber iniciado sesión, lo manda al login.
// Escucha los clics en toda la página, así funciona aunque las pelis
// se agreguen después con JavaScript.

document.addEventListener("click", function (event) {
    const peli = event.target.closest(".peli");   // ¿el clic fue dentro de una peli?
    if (peli === null) return;                     // no fue en una peli: no hace nada

    const usuario = localStorage.getItem("usuarioActivo");

    if (usuario === null) {
        event.preventDefault();                    // no lo deja entrar a la peli
        alert("Debes iniciar sesión para ver esta película.");
        window.location.href = "pages/login.html"; // lo manda al login
    }
});