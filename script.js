// Mensaje al cargar la página
window.addEventListener("load", () => {
    console.log("Proyecto cargado correctamente.");
});

// Resaltar el enlace activo del menú
const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(enlace => {
    enlace.addEventListener("click", () => {
        enlaces.forEach(e => e.classList.remove("activo"));
        enlace.classList.add("activo");
    });
});

// Botón de bienvenida
setTimeout(() => {
    alert("¡Bienvenido al proyecto de Despliegue de Aplicaciones Web!");
}, 1000);