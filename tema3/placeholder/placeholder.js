const API_URL = `https://jsonplaceholder.typicode.com/`;
const inputUserId= document.getElementById("user-id");
const btnbuscarUser= document.getElementById('buscar-user');
const spanUserNomber= document.getElementById('user-name');
const inputPost= document.getElementById('post-id');
const btnBuscarPost= document.getElementById('buscar-post');
const h3Title = document.getElementById('title');
const postBody= document.getElementById('body');
const listUsers= document.getElementById('user-list');

const listPosts= document.getElementById('post-list');

async function obtenerUsuario(id) {
    try {
        const url = API_URL + `users/` + id;
        const respuesta = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: El usuario con ID ${id} no existe`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }

        // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
        const usuario = await respuesta.json();
        return usuario;

    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener el usuario:", error.message);
    }
}
 
async function obtenerPost(id) {
    try {
        const url = API_URL + `posts/` + id;
        const respuesta = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: El post con ID ${id} no existe`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }

        // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
        const post = await respuesta.json();
        return post;

    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener el post:", error.message);
    }
}

async function obtenerUsuarios() {
    try {
        const url = API_URL + `users/`;
        const respuesta = await fetch(url);

        // 1. Verificamos explícitamente si el estado HTTP fue exitoso (200-299)
        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error(`404: El usuario con ID ${id} no existe`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }

        // 2. .json() también es asíncrono y devuelve una promesa, por lo que lleva await
        const usuarios = await respuesta.json();
        return usuarios;

    } catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener el usuario:", error.message);
    }
}


async function getUserPosts(idUser) {
    try{
        const url = API_URL + `users/` + idUser + `/posts`;
        const respuesta = await fetch(url);

        if(!respuesta.ok){
            if (respuesta.status === 404) {
                throw new Error(`404: El usuario con ID ${id} no existe`);
            }
            if (respuesta.status === 500) {
                throw new Error("500: Error interno en el servidor remoto");
            }
            throw new Error(`Error HTTP inesperado: ${respuesta.status}`);
        }
        const post = await respuesta.json();
        return post;

    }catch (error) {
        // Captura tanto caídas de red como los errores lanzados en el if (!respuesta.ok)
        console.error("Fallo al obtener el usuario:", error.message);
    }
}

btnbuscarUser.addEventListener('click', async () =>{
    const idUser= inputUserId.value;
    spanUserNomber.textContent= "Cargando usuario...";
    const user = await obtenerUsuario(idUser);
    spanUserNomber.textContent= user.name;
});

btnBuscarPost.addEventListener('click', async ()=>{
    const idPost= inputPost.value;
    h3Title.textContent="Cargando titulo...";
    postBody.textContent="Cargando descripción...";
    const post= await obtenerPost(idPost);
    h3Title.textContent= post.title;
    postBody.textContent=post.body;
})

async function getUsers() {
    const users= await obtenerUsuarios();

    users.forEach(user => {
        let li= document.createElement('li');
        li.textContent= user.name;
        li.dataset.id= user.id;
        listUsers.appendChild(li);
    });
}

function renderPost(post){
    const article= document.createElement('article');
    const h2= document.createElement('h2');
    const p= document.createElement('p');
    h2.textContent= post.title;
    p.textContent= post.body;
    article.append(h2,p);
    return article;
}

function showPosts(posts){
    listPosts.innerHTML="";
    posts.forEach(post =>{
        listPosts.appendChild(renderPost(post));
    });
}

listUsers.addEventListener('click', async(e) =>{
    if(e.target.tagName== 'LI'){
        listPosts.innerHTML="Cargando artículos..."
        const posts= await getUserPosts(e.target.dataset.id);
        showPosts(posts);
    }
})

getUsers();