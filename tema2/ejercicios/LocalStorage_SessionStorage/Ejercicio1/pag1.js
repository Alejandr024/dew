const formulario= document.getElementById("formulario");

const nombre= formulario.querySelector("input#nombre");
const edad= formulario.querySelector("input#edad");
const btn= formulario.querySelector("button");


function enviar(){
    let guardarNombre= localStorage.setItem('nombre', JSON.stringify(nombre.value));
    let guardarEdad=  localStorage.setItem('edad', JSON.stringify(edad.value));
}
