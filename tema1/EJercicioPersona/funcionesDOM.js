/* Ejericico 1 */

function limpiarPanel(){
    let panel= document.getElementById('personas');
    
    panel.innerHTML="";
}

/*Ejercicio 2 */

function mostrarNombre(PERSONAS){
    let personas= document.getElementById('personas');
    
    let lista= document.createElement('ul')
    let caja= 
    PERSONAS.forEach(persona => {
        let elemento= document.createElement('li')
        elemento.textContent= persona.nombre;
        lista.appendChild(elemento)
    });
    personas.appendChild(lista)
}


/* Ejercicio 3*/

function botonesPersonas(PERSONAS) {
    let nav = document.querySelector("nav");

    PERSONAS.forEach(persona => {
        let boton = document.createElement("button");

        boton.textContent = persona.nombre;
        boton.setAttribute("onclick", `mostrarPersonaId(${persona.id})`);

        nav.appendChild(boton);
    });
}
botonesPersonas(PERSONAS);

/* Ejercicio 4 */

function mostrarPersona(persona) {
    let panel = document.getElementById("personas");

    let divPersona = document.createElement("div");
    divPersona.className = "persona";

    let titulo = document.createElement("h2");
    titulo.textContent = persona.nombre + " (" + persona.edad + ")";

    let estudios = document.createElement("p");
    estudios.textContent = persona.estudios;

    let lista = document.createElement("ul");

    persona.intereses.forEach(interes => {
        let elemento = document.createElement("li");
        elemento.textContent = interes;
        lista.appendChild(elemento);
    });

    /*Ejercicio 9 */
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.onclick = function() {
        eliminarPersona(PERSONAS, persona.id);
        mostrarListadoPersonas(PERSONAS);
    };


    divPersona.appendChild(titulo);
    divPersona.appendChild(estudios);
    divPersona.appendChild(lista);
    /*Ejercicio 9 */
    divPersona.appendChild(botonEliminar);

    panel.appendChild(divPersona);
}


/*Ejercicio 5 */
function mostrarPersonaId(id) {
    let persona = PERSONAS.find(persona => persona.id === id);
    
    if (persona) {
        limpiarPanel();
        mostrarPersona(persona);
    } else {
        console.log("No se ha encontrado ninguna persona con ese ID.");
    }
}

/*Ejercicio 6 */

function mostrarListadoPersonas(personas) {
    limpiarPanel();

    personas.forEach(persona => {
        mostrarPersona(persona);
    });
}
/* Ejercicio 7 */

function crearPersona() {
    let nombre = document.querySelector('input[name="nombre"]').value;
    let edad = Number(document.querySelector('input[name="edad"]').value);
    let estudios = document.querySelector('input[name="estudios"]').value;
    let interesesTexto = document.querySelector('input[name="intereses"]').value;

    let intereses = interesesTexto.split(",").map(interes => interes.trim());

    let id = Math.floor(Math.random() * 99999) + 1;

    insertarPersona(PERSONAS, id, nombre, edad, estudios, intereses);

    mostrarListadoPersonas(PERSONAS);
    botonesPersonas(PERSONAS);
}

/* Ejercicio 8 */

function filtrarEdad() {
    let minima = Number(document.querySelector('input[name="minima"]').value);
    let maxima = Number(document.querySelector('input[name="maxima"]').value);

    let personasFiltradas = filtrarPersonasPorEdad(PERSONAS, minima, maxima);

    mostrarListadoPersonas(personasFiltradas);
}

/*El ejercicio 9 está arriba */

/*Llamar a la función de mostras a las personas para que salga todos en la pantalla a la hora de entrar o recargar */
mostrarListadoPersonas(PERSONAS);