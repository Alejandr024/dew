const listaOrigen = document.getElementById('ListOrigin');
const listaDestino = document.getElementById('ListDestiny');


function moveSelected(origin, destiny) {
    const seleccionados = [...origin.querySelectorAll('li.selected')];
    
    seleccionados.forEach(li => {
        destiny.appendChild(li);
        li.classList.remove('selected');
    });
}

function changeElementLeft() {
    moveSelected(listaDestino, listaOrigen);
}
function changeElementRight() {
    moveSelected(listaOrigen, listaDestino);
}
// 1. Agregar evento de selección a cada elemento de la lista origen
function agregarEventosSeleccion() {
    const elementos = [...listaOrigen.querySelectorAll('li')];
    elementos.forEach(li => {
        li.onclick= () => li.classList.toggle('selected');
    });
}
function init(){
    agregarEventosSeleccion();
}

init();