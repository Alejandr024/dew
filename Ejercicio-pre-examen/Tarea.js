class Tarea{
    tarea_id=0
    titulo=""
    finalizado=false

    constructor(tarea_id, titulo, finalizado=false){
        this.tarea_id=tarea_id;
        this.titulo=titulo;
        this.finalizado=finalizado;
    }
    mostrar(){
        return this.titulo;
    }
    
    render(){
        const li= document.createElement("li");
        li.dataset.id = this.tarea_id;

        const texto = document.createElement("span");
        texto.dataset.accion = "completar";
        texto.textContent = this.mostrar();

        if(this.finalizado){
            const del= document.createElement("del");
            del.appendChild(texto);
            li.appendChild(del);
        }else{
            li.appendChild(texto);
        }

        const botonEliminar = document.createElement("button");
        botonEliminar.type = "button";
        botonEliminar.dataset.accion = "eliminar";
        botonEliminar.textContent = "Eliminar";
        li.appendChild(botonEliminar);

        return li;
    }
}

export default Tarea;