const API_URL= "http://localhost:8000/";

const ulTaskList= document.getElementById('tasks-list');
const formCreateTask=document.getElementById('form-create-task');
const inputTitle= document.getElementById('title');
const selecPriority= document.getElementById('priority');
const chkNode= document.getElementById('start-node');
const selecProject= document.getElementById('project');
let PROJECTS;

async function getTasks(){
    const url= API_URL + "tasks";
    try {
        const respuesta = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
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
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener las tareas:", error.message);
        return{
            name: "Error al obtener las tareas: " + error.message
        }
    }
}

async function getProjects(){
    const url= API_URL + "projects";
    try {
        const respuesta = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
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
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener los proyectos:", error.message);
        return{
            name: "Error al obtener los proyectos: " + error.message
        }
    }
}

async function createTasks(task) {
    const url= API_URL + "tasks";
    const options={
        method:"POST",
        headers:{
            "Content-Type": "application/json", // Avisa al servidor de que el body es JSON
            "Accept": "application/json",       // Pide que la respuesta vuelva en JSON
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
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al crear la tarea:", error.message);
        return{
            name: "Error al crear la tarea: " + error.message
        }
    }
}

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

    const serverTasks= await createTasks(exampleTask);
    console.log(serverTasks);
    showAllTasks();
}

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

async function showAllTasks(){
    ulTaskList.textContent= "cargando...";
    const tasks= await getTasks();

    ulTaskList.textContent= "";
    showTasks(tasks);
}

formCreateTask.addEventListener('submit', async (e) => {
    e.preventDefault();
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

async function getAllProjects(){
    PROJECTS= await getProjects();
    PROJECTS.forEach(p =>{
        const option= document.createElement('option');
        option.textContent= p.code + ": " + p.name;
        option.value= p.id;
        selecProject.appendChild(option);
    });
}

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
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al borrar la tarea:", error.message);
        return false;
    }
}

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
getAllProjects();
showAllTasks();