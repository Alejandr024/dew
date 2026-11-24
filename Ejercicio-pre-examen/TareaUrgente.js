import Tarea from "./Tarea.js"

class TareaUrgente extends Tarea{
    #prioridad = "ALTA";
    
    get prioridad() {
        return this.#prioridad;
    }
    
    set prioridad(valor) {
        if (!["ALTA", "MEDIA", "BAJA"].includes(valor)) {
            throw new Error("Prioridad no válida");
        }
        this.#prioridad = valor;
    }

    constructor(tarea_id, titulo, finalizado, prioridad="ALTA"){
        super(tarea_id, titulo, finalizado);
        this.prioridad=prioridad;
    }

    render(){
        const li = super.render();
        li.classList.add(this.prioridad);
        return li;
    }
}

export default TareaUrgente;