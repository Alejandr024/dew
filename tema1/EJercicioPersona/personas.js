const PERSONAS = [
    {
        id: 61363,
        nombre: "Juan",
        edad: 30,
        estudios: "Medicina",
        intereses: ["Salud", "Deportes", "Tecnología"],
    },
    {
        id: 36461,
        nombre: "María",
        edad: 25,
        estudios: "Diseño Gráfico",
        intereses: ["Arte", "Creatividad", "Tecnología"],
    },
    {
        id: 56136,
        nombre: "Carlos",
        edad: 58,
        estudios: "Ingeniería de Software",
        intereses: ["Programación", "Videojuegos", "Tecnología"],
    },
    {
        id: 26613,
        nombre: "Laura",
        edad: 31,
        estudios: "Derecho",
        intereses: ["Justicia", "Derechos Humanos", "Deportes"],
    },
    {
        id: 76136,
        nombre: "Ana",
        edad: 28,
        estudios: "Psicología",
        intereses: ["Salud", "Deportes", "Cocina"],
    },
    {
        id: 91364,
        nombre: "Sofía",
        edad: 40,
        estudios: "Ciencias de la Computación",
        intereses: ["Programación", "Música", "Cocina"],
    },
    {
        id: 63669,
        nombre: "Pedro",
        edad: 22,
        estudios: "Diseño Gráfico",
        intereses: ["Arte", "Creatividad", "Tecnología"],
    },
    {
        id: 36416,
        nombre: "Lucía",
        edad: 35,
        estudios: "Medicina",
        intereses: ["Salud", "Deportes", "Viajes"],
    },
    {
        id: 56173,
        nombre: "Miguel",
        edad: 45,
        estudios: "Ingeniería de Software",
        intereses: ["Programación", "Videojuegos", "Tecnología"],
    },
    {
        id: 26634,
        nombre: "Elena",
        edad: 29,
        estudios: "Derecho",
        intereses: ["Justicia", "Derechos Humanos", "Deportes"],
    },
    {
        id: 76145,
        nombre: "Javier",
        edad: 33,
        estudios: "Psicología",
        intereses: ["Salud", "Deportes", "Viajes"],
    },
    {
        id: 21325,
        nombre: "Martina",
        edad: 38,
        estudios: "Ciencias de la Computación",
        intereses: ["Programación", "Música", "Cocina"],
    },
    {
        id: 63628,
        nombre: "Diego",
        edad: 27,
        estudios: "Diseño Gráfico",
        intereses: ["Arte", "Creatividad", "Tecnología"],
    },
    {
        id: 36457,
        nombre: "Isabel",
        edad: 32,
        estudios: "Medicina",
        intereses: ["Salud", "Deportes", "Viajes"],
    },
    {
        id: 56182,
        nombre: "Andrés",
        edad: 50,
        estudios: "Ingeniería de Software",
        intereses: ["Programación", "Videojuegos", "Tecnología"],
    },
    {
        id: 26691,
        nombre: "Carmen",
        edad: 26,
        estudios: "Derecho",
        intereses: ["Justicia", "Derechos Humanos", "Deportes"],
    },
    {
        id: 76112,
        nombre: "Raúl",
        edad: 34,
        estudios: "Psicología",
        intereses: ["Salud", "Deportes", "Viajes"],
    },
    {
        id: 71347,
        nombre: "Susana",
        edad: 44,
        estudios: "Ciencias de la Computación",
        intereses: ["Programación", "Música", "Cocina"],
    }
];

/*Ejercicio 1*/

function buscarPersonaPorId(PERSONAS, id){
    PERSONAS.forEach(persona => {
        if(persona.id==id){
            console.log("Id:" + persona.id +"\n Nombre: "+persona.nombre);
        }
    });
}

/*Ejercicio 2*/

function filtrarPersonasPorEstudios(PERSONAS, estudios){
    let personasEstudiosFiltrados=[];
    
    PERSONAS.forEach(persona => {
        if(persona.estudios === estudios){
            personasEstudiosFiltrados.push(persona);
        }
    });
    
    return personasEstudiosFiltrados
}


/*Ejercicio 3*/


function filtrarPersonasPorEdad(PERSONAS, min_edad, max_edad){
    let personasEdadFiltrados=[];
    
    PERSONAS.forEach(persona => {
        if(min_edad<= persona.edad && persona.edad <= max_edad){
            personasEdadFiltrados.push(persona);
        }
    });
    
    return personasEdadFiltrados;
}

/* Ejercicio 4 */

function filtrarPersonaPorInteres(PERSONAS, intereses){
    let personasInteresesFiltrados=[];
    
    PERSONAS.forEach(persona => {
        if(persona.intereses.includes(intereses)){
            personasInteresesFiltrados.push(persona);
        }
    });
    
    return personasInteresesFiltrados;
}


/* Ejercicios 5 */

function nombres(PERSONAS){
    return PERSONAS.map(persona => persona.nombre);
}


/* Ejercicio 6 */

function mediaEdad(PERSONAS) {
    let number=0;
    
    PERSONAS.forEach(persona => {
        number+=persona.edad;
    });
    
    return number/PERSONAS.length;
}


/* Ejercicio 7 */

function intereses(PERSONAS){
    let interesesPersonas= new Set();
    
    PERSONAS.forEach(persona => {
        persona.intereses.forEach( interes => interesesPersonas.add(interes))
    });
    
    return interesesPersonas;
}


/* Ejercicio 8 */

function insertarPersona(PERSONAS, id, nombre, edad, estudios, intereses){
    let persona = 
        {       
            id: id,
            nombre: nombre,
            edad: edad,
            estudios: estudios,
            intereses: intereses,
        };
    
    PERSONAS.push(persona);
    
    console.log("Persona agregada")
    
}


/* Ejercicio 9 */

function eliminarPersona(PERSONAS, id){
    let indice = PERSONAS.findIndex(persona => persona.id === id);
    
    if (indice !== -1) {
        PERSONAS.splice(indice, 1);
        console.log("Persona eliminada");
    } else {
        console.log("No se ha encontrado la persona");
}
}
