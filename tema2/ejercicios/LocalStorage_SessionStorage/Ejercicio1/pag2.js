const nombre= document.querySelector("span#nombre");
const edad= document.querySelector("span#edad");

const nombreGuardado = localStorage.getItem("nombre");
const edadGuardada = localStorage.getItem("edad");

const nombreValor = nombreGuardado ? JSON.parse(nombreGuardado) : "";
const edadValor = edadGuardada ? JSON.parse(edadGuardada) : "";

nombre.textContent = nombreValor.trim() || "Anónimo";
edad.textContent = edadValor || "Sin edad";