const formulario = document.querySelector("form#formulario");
const color = document.querySelector("p input#color");
const size = document.querySelector("p input#size");
const texto = document.querySelector("p#texto");

// Aplica al texto el color y el tamaño seleccionados en los controles.
function actualizarTexto() {
    texto.style.color = color.value;
    texto.style.fontSize = `${size.value}px`;
}

// Recuperamos los valores guardados anteriormente en el navegador.
const colorGuardado = localStorage.getItem("color");
const sizeGuardado = localStorage.getItem("size");

// Si hay valores guardados, los ponemos en los controles.
if (colorGuardado !== null) color.value = colorGuardado;
if (sizeGuardado !== null) size.value = sizeGuardado;

// Aplicamos al texto los valores iniciales (guardados o predeterminados).
actualizarTexto();

// Actualizamos el texto cada vez que el usuario cambia un control.
color.addEventListener("input", actualizarTexto);
size.addEventListener("input", actualizarTexto);

// Al enviar el formulario, evitamos que la página se recargue y guardamos los valores.
formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    localStorage.setItem("color", color.value);
    localStorage.setItem("size", size.value);
});