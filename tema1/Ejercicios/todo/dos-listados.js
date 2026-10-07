const listaOrigen = document.getElementById('OElements');
const listaDestino = document.getElementById('CElements');

// 1. Agregar evento de selección a cada elemento de la lista origen
function agregarEventosSeleccion() {
    const elementos = listaOrigen.querySelectorAll('li');
    elementos.forEach(li => {
        li.addEventListener('click', () => {
            li.classList.toggle('selected');
        });
    });
}

function moveSelected() {
    const seleccionados = listaOrigen.querySelectorAll('li.selected');
    
    seleccionados.forEach(li => {
        listaDestino.appendChild(li);
        li.classList.remove('selected');
    });
}

agregarEventosSeleccion();