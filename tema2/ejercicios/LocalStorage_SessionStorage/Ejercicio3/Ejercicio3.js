const formulario= document.querySelector("form#formulario-tareas");
const tareaInput= formulario.querySelector("input#nueva-tarea");
const lista_tareas= document.querySelector("section ul#lista-tareas");
const buscador = document.querySelector("#buscar-tarea");
const prioridadInput = formulario.querySelector("select#prioridad");
const filtroPrioridad = document.querySelector("select#filtrar-prioridad");
const ordenPrioridad = document.querySelector("select#orden-prioridad");


const tareasGuardadas= localStorage.getItem("tareas");
let tareas= tareasGuardadas? JSON.parse(tareasGuardadas) : [];
tareas = tareas.map((tarea) =>
    typeof tarea === "string"
        ? { tarea: tarea, prioridad: "media" }
        : tarea
);

function eliminarTarea(indice) {
    tareas.splice(indice, 1);
    localStorage.setItem("tareas", JSON.stringify(tareas));
    renderizarTareas();
}

function renderizarTareas() {
    lista_tareas.innerHTML = "";
    
    const nivelPrioridad = { baja: 1, media: 2, alta: 3 };

    tareas.sort((a, b) => {
        if (ordenPrioridad.value === "alta-baja") {
            return nivelPrioridad[b.prioridad.toLowerCase()]
                - nivelPrioridad[a.prioridad.toLowerCase()];
        }

            if (ordenPrioridad.value === "baja-alta") {
                return nivelPrioridad[a.prioridad.toLowerCase()]
                    - nivelPrioridad[b.prioridad.toLowerCase()];
        }
        return a.tarea.localeCompare(b.tarea, "es", { sensitivity: "base" });
    });
    
    const busqueda = buscador.value.toLowerCase();
    const prioridadSeleccionada = filtroPrioridad.value.toLowerCase();

    const tareasFiltradas = tareas
    .map((tarea, indice) => ({ tarea, indice }))
    .filter(({ tarea }) =>
        tarea.tarea.toLowerCase().includes(busqueda) &&
        (prioridadSeleccionada === "todas" ||
            tarea.prioridad.toLowerCase() === prioridadSeleccionada)
    );

    
    tareasFiltradas.forEach(({tarea, indice}) => {
        const elementoTarea = document.createElement("li");
        elementoTarea.textContent = `${tarea.tarea} || Prioridad: ${tarea.prioridad}`;

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", () => eliminarTarea(indice));

        elementoTarea.appendChild(botonEliminar);
        lista_tareas.appendChild(elementoTarea);
    });
}

formulario.addEventListener('submit', (evento) =>{
    //evitar que recarge
    evento.preventDefault();
    
    //guardar la tarea en la lista de tareas y su prioridad
    const textoTarea= tareaInput.value.trim();
    if (textoTarea === "") return;
    const textoPrioridad= prioridadInput.value;
    
    const tarea_prioridad={
        tarea: textoTarea,
        prioridad: textoPrioridad
    }
    
    //guardar tarea en el array
    tareas.push(tarea_prioridad);
    localStorage.setItem("tareas", JSON.stringify(tareas));
    renderizarTareas();
    tareaInput.value="";
});

filtroPrioridad.addEventListener("change", renderizarTareas);
buscador.addEventListener("input", renderizarTareas);
ordenPrioridad.addEventListener("change", renderizarTareas);
renderizarTareas();