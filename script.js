const boton = document.getElementById("btnMensaje");

const formulario = document.getElementById("miFormulario");

const nombre = document.getElementById("nombre");

const correo = document.getElementById("correo");

const mensajeFormulario = document.getElementById("mensajeFormulario");

boton.addEventListener("click", function () {
    alert("Hola, este botón funciona correctamente.");
});

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    if (nombre.value.trim() === "" || correo.value.trim() === "") {
        mensajeFormulario.textContent = "Por favor, completa todos los campos.";
        mensajeFormulario.style.color = "red";
        return;
    }

    mensajeFormulario.textContent = "Formulario enviado correctamente.";
    mensajeFormulario.style.color = "green";
});