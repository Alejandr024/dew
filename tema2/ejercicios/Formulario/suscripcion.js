const contenedor = document.getElementById("temasContainer");
const checkboxesTemas = [];
const errorTemas = document.querySelector(".errorTemas");

temas.forEach((tema) => {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "tema[]";
    checkbox.id = tema;
    checkbox.value = tema;

    const label = document.createElement("label");
    label.htmlFor = tema;
    label.textContent = tema;

    checkboxesTemas.push(checkbox);
    contenedor.append(checkbox, label, document.createElement("br"));
});

const precios = {
    basico: 5,
    estandar: 10,
    premium: 15,
    elite: 20
};

const precioElemento = document.getElementById("precio");
const opcionesTipo = document.querySelectorAll('input[name="tipo"]');

function actualizarPrecio() {
    const seleccion = document.querySelector('input[name="tipo"]:checked');
    precioElemento.textContent = `${precios[seleccion.value]} €`;
}

opcionesTipo.forEach((opcion) => {
    opcion.addEventListener("change", actualizarPrecio);
    opcion.addEventListener("change", () => {
        errorTemas.textContent = "";

        if (opcion.checked && opcion.value === "elite") {
            checkboxesTemas.forEach((checkbox) => {
                checkbox.checked = true;
            });
        }
    });
});

checkboxesTemas.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
        errorTemas.textContent = "";
    });
});

actualizarPrecio();

const formulario = document.getElementById("suscripcionForm");
const nombre = document.getElementById("nombre");
const dni = document.getElementById("dni");

const errorNombre = nombre.parentElement.querySelector(".error");
const errorDni = dni.parentElement.querySelector(".error");

function validarNombre() {
    nombre.value = nombre.value.toUpperCase();

    let mensaje = "";
    if (!nombre.value.trim()) {
        mensaje = "El nombre es obligatorio.";
    } else if (nombre.value.trim().length < 3) {
        mensaje = "El nombre debe tener al menos 3 caracteres.";
    }

    errorNombre.textContent = mensaje;
    nombre.setCustomValidity(mensaje);
}

function validarDni() {
    let mensaje = "";

    if (!dni.value) {
        mensaje = "El DNI es obligatorio.";
    } else if (!/^\d{8}-[A-Z]$/.test(dni.value)) {
        mensaje = "El DNI debe tener el formato 12345678-A.";
    }

    errorDni.textContent = mensaje;
    dni.setCustomValidity(mensaje);
}

nombre.addEventListener("input", validarNombre);
dni.addEventListener("input", validarDni);

formulario.addEventListener("submit", (evento) => {
    validarNombre();
    validarDni();

    const tipo = document.querySelector('input[name="tipo"]:checked').value;
    const cantidades = {
        basico: 1,
        estandar: 3,
        premium: 6,
        elite: checkboxesTemas.length
    };

    const seleccionados = checkboxesTemas.filter((checkbox) => checkbox.checked).length;
    const requeridos = cantidades[tipo];
    const temasValidos = seleccionados === requeridos;

    errorTemas.textContent = temasValidos
        ? ""
        : `Debes seleccionar exactamente ${requeridos} tema(s) para esta suscripción.`;

    if (!temasValidos || !formulario.checkValidity()) {
        evento.preventDefault();
        formulario.reportValidity();
    }
});