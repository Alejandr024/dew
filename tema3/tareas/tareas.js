// Dirección base de la API del backend.
const API_URL= "http://localhost:8000/";

// Referencias a los elementos del HTML que usa este archivo.
const ulTaskList= document.getElementById('tasks-list');
const formCreateTask=document.getElementById('form-create-task');
const inputTitle= document.getElementById('title');
const selecPriority= document.getElementById('priority');
const chkNode= document.getElementById('start-node');
const selecProject= document.getElementById('project');
// Guarda los proyectos recibidos de la API.
let PROJECTS;

// Solicita a la API la lista de tareas.
async function getTasks(){
    const url= API_URL + "tasks";
    try {
        const respuesta = await fetch(url);

        // Comprueba si la respuesta HTTP indica éxito.
        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: No se encuentra el recurso tasks`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }

        return await respuesta.json();
    } catch (error) {
        // Informa del fallo de red o de una respuesta HTTP errónea.
        console.error("Fallo al obtener las tareas:", error.message);
        return{
            name: "Error al obtener las tareas: " + error.message
        }
    }
}

// Solicita a la API la lista de proyectos.
async function getProjects(){
    const url= API_URL + "projects";
    try {
        const respuesta = await fetch(url);

        // Comprueba si la respuesta HTTP indica éxito.
        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: No se encuentra el recurso projects`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }

        return await respuesta.json();
    } catch (error) {
        // Informa del fallo de red o de una respuesta HTTP errónea.
        console.error("Fallo al obtener los proyectos:", error.message);
        return{
            name: "Error al obtener los proyectos: " + error.message
        }
    }
}

// Envía una tarea nueva a la API y devuelve la respuesta.
async function createTasks(task) {
    const url= API_URL + "tasks";
    const options={
        method:"POST",
        headers:{
            "Content-Type": "application/json", // Indica que el cuerpo enviado está en formato JSON.
            "Accept": "application/json",       // Solicita una respuesta en formato JSON.
        },
        body: JSON.stringify(task)
    }
    try{
        const respuesta= await fetch(url, options);
        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}: ${respuesta.statusText}`);
        }
        const newTasks= await respuesta.json();
        return newTasks;
    }catch (error) {
        // Informa del fallo de red o de una respuesta HTTP errónea.
        console.error("Fallo al crear la tarea:", error.message);
        return{
            name: "Error al crear la tarea: " + error.message
        }
    }
}

// Crea una tarea de ejemplo para probar el envío a la API.
async function createExampleTask() {
    const exampleTask= 
    {
        "title": "Mi tarea desde el cliente",
        "description": "Implement PyJWT token generation and Argon2 password hashing.",
        "priority": "medium",
        "estimated_hours": 8,
        "project_id": 1,
        "is_start_node": false,
        "is_end_node": false,
        "depends_on": [
            1,
            2
        ],
        "assignees": [
            "ana.dev",
            "carlos.sec"
        ]
    }

    // Actualiza la lista para mostrar la tarea recién creada.
    const serverTasks= await createTasks(exampleTask);
    console.log(serverTasks);
    showAllTasks();
}

// Construye y añade a la página un elemento por cada tarea.
function showTasks(tasks) {
    tasks. forEach(t => {
        const li = document.createElement('li');
        li.dataset.id = t.id;
        li.textContent = `${t.id} - ${t.title}`;
        li.classList.add(t.priority);
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent= "Eliminar";
        btnEliminar.classList.add('btnDelete');
        li.appendChild(btnEliminar);
        ulTaskList.appendChild(li);
    });
}

// Muestra un estado de carga y vuelve a dibujar todas las tareas.
async function showAllTasks(){
    ulTaskList.textContent= "cargando...";
    const tasks= await getTasks();

    ulTaskList.textContent= "";
    showTasks(tasks);
}

// Al enviar el formulario, crea una tarea con los valores introducidos.
formCreateTask.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Recoge los datos del formulario y completa los campos restantes.
    const newTask=  
    {
        "title": inputTitle.value,
        "description": "Implement PyJWT token generation and Argon2 password hashing.",
        "priority": selecPriority.value,
        "estimated_hours": 8,
        "project_id": selecProject.value,
        "is_start_node": chkNode.checked,
        "is_end_node": false,
        "depends_on": [],
        "assignees": []
    }

    const serverTasks= await createTasks(newTask);
    console.log(serverTasks);
    showAllTasks();
})

// Carga los proyectos en el selector del formulario.
async function getAllProjects(){
    PROJECTS= await getProjects();
    PROJECTS.forEach(p =>{
        const option= document.createElement('option');
        option.textContent= p.code + ": " + p.name;
        option.value= p.id;
        selecProject.appendChild(option);
    });
}

// Elimina una tarea por su identificador; devuelve si la operación tuvo éxito.
async function deleteTask(id){
    const url= API_URL + "tasks/" + id;
    const options={
        method:"DELETE",
    }
    try{
        const respuesta= await fetch(url, options);
        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}: ${respuesta.statusText}`);
        }
        return true;
    }catch (error) {
        // Informa del fallo de red o de una respuesta HTTP errónea.
        console.error("Fallo al borrar la tarea:", error.message);
        return false;
    }
}

// Detecta clics en la lista y procesa los que se hacen en un botón de borrar.
ulTaskList.addEventListener('click', async (e) =>{
    const element= e.target;
    if(element.classList.contains('btnDelete')){
        const id= element.parentElement.dataset.id;
        console.log("borrando...", id);
        if (await deleteTask(id)){
            console.log("borrado.");
            element.parentElement.remove();
        }else{
            console.log("Error al borrar.");
            showAllTasks();
        }
    }
})
// Carga los datos iniciales al abrir la página.
getAllProjects();
showAllTasks();