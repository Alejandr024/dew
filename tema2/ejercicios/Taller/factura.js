// Capturar elementos del DOM
const inputConcepto = document.getElementById('concepto');
const inputCantidad = document.getElementById('cantidad');
const inputPrecio = document.getElementById('precio');
const btnInsertar = document.getElementById('btn-insertar');
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const radioTasas = document.querySelectorAll('input[name="tasa"]');

const celdaSubtotal = document.getElementById('val-subtotal');
const celdaTasa = document.getElementById('val-tasa');
const celdaImpuestos = document.getElementById('val-impuestos');
const celdaTotal = document.getElementById('val-total');
// Función para formatear a moneda (Euros)
const formatoMoneda = (numero) => {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(numero);
};

// Función Principal: Recalcular Totales
const recalcularTotales = () => {
    let subtotal = 0;
    // Recorrer todas las filas de la tabla para sumar el Precio Total
    const filas = cuerpoTabla.querySelectorAll('tr');
    filas.forEach(fila => {
        const precioTotalFila = parseFloat(fila.getAttribute('data-precio-total'));
        subtotal += precioTotalFila;
    });
    // Leer tasa de impuesto activa
    const tasaSeleccionada = document.querySelector('input[name="tasa"]:checked');
    const valorTasa = parseFloat(tasaSeleccionada.value);
    const porcentajeTasa = (valorTasa * 100) + '%';
    // Cálculos
    const impuestos = subtotal * valorTasa;
    const totalFinal = subtotal + impuestos;
    // Actualizar Resumen en el DOM
    celdaSubtotal.textContent = formatoMoneda(subtotal);
    celdaTasa.textContent = porcentajeTasa;
    celdaImpuestos.textContent = formatoMoneda(impuestos);
    celdaTotal.textContent = formatoMoneda(totalFinal);
};

// Escuchar cambios en los botones de impuestos
radioTasas.forEach(radio => {
    radio.addEventListener('change', recalcularTotales);
});

// Evento para Insertar Producto
btnInsertar.addEventListener('click', () => {
    const concepto = inputConcepto.value.trim();
    const cantidad = parseInt(inputCantidad.value);
    const precio = parseFloat(inputPrecio.value);
    // Validación básica
    if (concepto === '' || isNaN(cantidad) || cantidad <= 0 || isNaN(precio) || precio < 0) {
        alert("Por favor, ingrese valores válidos en Concepto, Cantidad y Precio.");
        return;
    }
    // Calcular precio total por línea
    const precioTotalLinea = cantidad * precio;
    // Crear la fila (<tr>)
    const nuevaFila = document.createElement('tr');
    nuevaFila.setAttribute('data-precio-total', precioTotalLinea);
    nuevaFila.innerHTML = `
        <td>${concepto}</td>
        <td>${cantidad}</td>
        <td>${formatoMoneda(precio)}</td>
        <td>${formatoMoneda(precioTotalLinea)}</td>
        <td style="text-align: center;"><button class="btn-eliminar">X</button></td>
    `;
    // Funcionalidad al botón de eliminar de esta fila
    const btnEliminar = nuevaFila.querySelector('.btn-eliminar');
    btnEliminar.addEventListener('click', () => {
        nuevaFila.remove();
        recalcularTotales();
    });
    // Añadir fila a la tabla
    cuerpoTabla.appendChild(nuevaFila);
    // Limpiar los campos
    inputConcepto.value = '';
    inputCantidad.value = '1';
    inputPrecio.value = '';
    inputConcepto.focus();
    // Recalcular el total general
    recalcularTotales();
});

// Llamada inicial para asegurar que la tabla cargue en cero
recalcularTotales();