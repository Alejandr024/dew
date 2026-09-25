//Ejercicio 1
/*
function saludo (name) {
    return "Hola, " + name + "!";
}

console.log(saludo("Alejandro"));
*/

//Ejercicio 2
/*
function suma (n1,n2) {
     return n1 + n2;
}

console.log(suma(5,3));
*/

//Ejercicio 3
/*
function mayor(n1,n2) {
    if(n1>n2){
        return n1;
    } else if(n2>n1){
        return n2;
    } else{
        return "Los números son iguales.";
    }
}

console.log(mayor(10,7));
*/
//Ejercicio 4
/*
function parImpar(number) {
    if(number%2 === 0){
        return "par";
    }else{
        return "impar";
    }
}

console.log(parImpar(6));
*/

//Ejercicio 5
/*
function sumaArray(array){
    let result=0;

    array.forEach((number) => {
        result+=number;
    });
    return result;
}
 
let array= [1,2,3,4,5];
console.log(sumaArray(array));
*/

//Ejercicio 6
/*
function numeroMayor(array){
    let result=0;
    array.forEach(number => {
        if(number>result){
            result=number;
        }
        
    });
    return result;
}
console.log(numeroMayor([3,7,1,9,2]));
*/
//Ejercicio 7
/*
const libro= {
    title: "El Señor de los Anillos",
    author: "J.R.R Tolkien",
    pages: 1178
};

function presentacion(object){
    return "Titulo: " + object.title + ", Autor: " + object.author + ", Páginas: " + object.pages;
}



console.log(presentacion(libro));
*/

//Ejercicio 8
/*
let object1={
    name: "Zumo naranja",
    price: 1.50,
    stock: 22
};

let object2={
    name: "Cascos sony",
    price: 33.50,
    stock: 10
};

const objects =[object1,object2];
function products(objects) {
    let result="";
    objects.forEach(object => {
        result+="Nombre: " + object.name + ", Precio: " + object.price + "\n";
    });
    return result;
}
console.log(products(objects))
*/
//Ejercicio 9

let object1={
    name: "Zumo naranja",
    price: 1.50,
    stock: 22
};

let object2={
    name: "Cascos sony",
    price: 33.50,
    stock: 10
};

const objects =[object1,object2];

function newArray(objects, maxPrice) {
    let result=[];
    objects.forEach(object => {
        if(object.price<=maxPrice){
            result.push(object);
        }
    });

    return console.log(result);
}

console.log(newArray(objects, 20.50));