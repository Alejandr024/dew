const imagen = document.querySelector('#dado');
const saldoTexto = document.querySelector('#saldo');
const cantidadApostada = document.querySelector('#cantidad');
const resultadoTexto = document.querySelector('#resultado');
const botonJugar = document.querySelector('#jugar');

let saldo = 10;
let numeroAnterior = null;

function actualizarSaldo() {
    saldoTexto.textContent = `Dinero acumulado: ${saldo}`;
}

function play() {
    const apuesta = Number(cantidadApostada.value);

    if (numeroAnterior !== null) {
        if (!Number.isInteger(apuesta) || apuesta <= 0) {
            resultadoTexto.textContent = 'Introduce una apuesta entera mayor que 0.';
            cantidadApostada.focus();
            return;
        }

        if (apuesta > saldo) {
            resultadoTexto.textContent = 'No puedes apostar más dinero del disponible.';
            cantidadApostada.focus();
            return;
        }
    }

    let numero =  Math.floor(Math.random() * 6) + 1;
    imagen.src= `IMG/dice${numero}.gif`;
    imagen.alt = `Dado mostrando el número ${numero}`;

    if (numeroAnterior === null) {
        numeroAnterior = numero;
        return;
    }

    const numeroAnteriorTirada = numeroAnterior;
    if (numero > numeroAnteriorTirada) {
        saldo += apuesta;
        resultadoTexto.textContent = `¡Has ganado! ${numero} es mayor que ${numeroAnteriorTirada}.`;
    } else {
        saldo -= apuesta;
        resultadoTexto.textContent = `${numero} no es mayor que ${numeroAnteriorTirada}. Has perdido la apuesta.`;
    }

    numeroAnterior = numero;
    actualizarSaldo();

    if (saldo === 0) {
        alert('Te has quedado sin dinero. El juego comenzará de nuevo.');
        saldo = 10;
        numeroAnterior = null;
        cantidadApostada.value = '1';
        actualizarSaldo();
        resultadoTexto.textContent = '';
        play();
    }
}

botonJugar.addEventListener('click', play);
actualizarSaldo();
play();