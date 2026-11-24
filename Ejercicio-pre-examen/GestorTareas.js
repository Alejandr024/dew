import Tarea from "./Tarea.js";
import TareaUrgente from "./TareaUrgente.js";
import Recordatorio from "./Recordatorio.js";

class GestorTareas{
    #contenedor;

    constructor(idContenedor){
        const contenedor= document.getElementById(idContenedor);
        if (!contenedor || contenedor.tagName !== "UL") {
            throw new Error("No se encontró un elemento <ul> con ese ID");
        }

        this.#contenedor = contenedor;
        this.#contenedor.addEventListener("click", event => this.#manejarClick(event));
    }

    #manejarClick(event) {
        if (!(event.target instanceof Element)) {
            return;
        }

        const accion = event.target.closest("[data-accion]");
        if (!accion || !this.#contenedor.contains(accion)) {
            return;
        }

        const elementoTarea = accion.closest("li[data-id]");
        if (!elementoTarea || !this.#contenedor.contains(elementoTarea)) {
            return;
        }

        const id = elementoTarea.dataset.id;
        const tareas = this.getAll();

        if (accion.dataset.accion === "eliminar") {
            this.#guardar(tareas.filter(tarea => String(tarea.tarea_id) !== id));
        } else if (accion.dataset.accion === "completar") {
            const tarea = tareas.find(tarea => String(tarea.tarea_id) === id);
            if (!tarea) {
                return;
            }

            tarea.finalizado = !tarea.finalizado;
            this.#guardar(tareas);
        } else {
            return;
        }

        this.render();
    }

    #serializar(tarea) {
        const registro = {
            tarea_id: tarea.tarea_id,
            titulo: tarea.titulo,
            finalizado: tarea.finalizado
        };

        if (tarea instanceof TareaUrgente) {
            registro.tipo = "urgente";
            registro.prioridad = tarea.prioridad;
        } else if (tarea instanceof Recordatorio) {
            registro.tipo = "recordatorio";
            registro.descripcion = tarea.descripcion;
        } else if (tarea instanceof Tarea) {
            registro.tipo = "tarea";
        } else {
            throw new TypeError("Solo se pueden guardar instancias de Tarea");
        }

        return registro;
    }

    #guardar(tareas) {
        const registros = tareas.map(tarea => this.#serializar(tarea));
        localStorage.setItem("tareas", JSON.stringify(registros));
    }

    #deserializar(registro) {
        if (!registro || typeof registro !== "object") {
            throw new TypeError("Registro de tarea no válido");
        }

        switch (registro.tipo) {
            case "tarea":
                return new Tarea(registro.tarea_id, registro.titulo, registro.finalizado);
            case "urgente":
                return new TareaUrgente(
                    registro.tarea_id,
                    registro.titulo,
                    registro.finalizado,
                    registro.prioridad
                );
            case "recordatorio":
                return new Recordatorio(
                    registro.tarea_id,
                    registro.titulo,
                    registro.finalizado,
                    registro.descripcion
                );
            default:
                throw new Error(`Tipo de tarea no reconocido: ${registro.tipo}`);
        }
    }

    getAll() {
        const guardadas = localStorage.getItem("tareas");
        if (guardadas === null) {
            return [];
        }

        const registros = JSON.parse(guardadas);
        if (!Array.isArray(registros)) {
            throw new TypeError("El almacenamiento de tareas no contiene una lista");
        }

        return registros.map(registro => this.#deserializar(registro));
    }

    add(tarea) {
        const tareas = this.getAll();
        tareas.push(tarea);
        this.#guardar(tareas);
    }

    get(id) {
        const tareas = this.getAll();
        return tareas.find(tarea => String(tarea.tarea_id) === String(id));
    }

    delete(id) {
        const tareas = this.getAll();
        const actualizadas = tareas.filter(tarea => String(tarea.tarea_id) !== String(id));
        this.#guardar(actualizadas);
    }

    render() {
        this.#contenedor.replaceChildren();
        
        for (const tarea of this.getAll()) {
            this.#contenedor.appendChild(tarea.render());
        }
    }
}

export default GestorTareas;