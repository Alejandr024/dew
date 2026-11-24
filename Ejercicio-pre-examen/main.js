import GestorTareas from "./GestorTareas.js";
import Tarea from "./Tarea.js";
import TareaUrgente from "./TareaUrgente.js";
import Recordatorio from "./Recordatorio.js";

const gestor = new GestorTareas("lista-tareas");
const formulario = document.getElementById("formulario-tarea");
const tipoTarea = document.getElementById("tipo-tarea");
const camposPrioridad = document.getElementById("campos-prioridad");
const prioridad = document.getElementById("tarea-prioridad");
const camposDescripcion = document.getElementById("campos-descripcion");
const descripcion = document.getElementById("tarea-descripcion");
const mensaje = document.getElementById("mensaje");

function actualizarCamposOpcionales() {
    const esUrgente = tipoTarea.value === "urgente";
    const esRecordatorio = tipoTarea.value === "recordatorio";

    camposPrioridad.hidden = !esUrgente;
    prioridad.required = esUrgente;
    camposDescripcion.hidden = !esRecordatorio;
    descripcion.required = esRecordatorio;
}

tipoTarea.addEventListener("change", actualizarCamposOpcionales);

formulario.addEventListener("submit", event => {
    event.preventDefault();

    const datos = new FormData(formulario);
    const id = Number(datos.get("tarea_id"));
    const titulo = datos.get("titulo").trim();

    if (!titulo) {
        mensaje.textContent = "Escribe un título para la tarea.";
        return;
    }

    if (gestor.get(id)) {
        mensaje.textContent = `Ya existe una tarea con el ID ${id}.`;
        return;
    }

    let tarea;
    switch (datos.get("tipo")) {
        case "urgente":
            tarea = new TareaUrgente(id, titulo, false, datos.get("prioridad"));
            break;
        case "recordatorio":
            {
                const textoDescripcion = datos.get("descripcion").trim();
                if (!textoDescripcion) {
                    mensaje.textContent = "Escribe una descripción para el recordatorio.";
                    return;
                }
                tarea = new Recordatorio(id, titulo, false, textoDescripcion);
            }
            break;
        default:
            tarea = new Tarea(id, titulo);
    }

    gestor.add(tarea);
    gestor.render();
    mensaje.textContent = "Tarea añadida.";
    formulario.reset();
    actualizarCamposOpcionales();
});

document.getElementById("refrescar").addEventListener("click", () => {
    gestor.render();
    mensaje.textContent = "Lista actualizada.";
});

actualizarCamposOpcionales();
gestor.render();
