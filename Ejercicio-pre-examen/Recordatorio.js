import Tarea from "./Tarea.js"

class Recordatorio extends Tarea{
    constructor(tarea_id, titulo, finalizado, descripcion){
        super(tarea_id, titulo, finalizado);
        this.descripcion=descripcion;
    }

    mostrar(){
        return `${this.titulo}: ${this.descripcion}`;
    }

    get longitud(){
        return this.descripcion.length;
    }
}

export default Recordatorio;