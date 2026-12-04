const API_URL= "http://localhost:8000/";

async function getTaks(){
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
}