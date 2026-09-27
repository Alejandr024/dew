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
*/

//Ejercicio 10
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
function sumaInventario(objects){
    let result=0;

    objects.forEach(object => {
        result+=object.price*object.stock;
        
    });

    return "Valor total de todo el inventario: " + result + "€.";
}
console.log(sumaInventario(objects));
*/

//Ejercicio 11
/*
function pares(array){
    return array.filter((number)=>  number%2===0);
}
let array= [1,2,3,4,5,6];
console.log(pares(array));
*/
//Ejercicio 12
/*
function arrayDuplicado(array){
    return array.map((number) =>number*2);
}
let array=[1,2,3];

console.log(arrayDuplicado(array));
*/
//Ejercicio 13
/*
function imprimirArrayForEach(array){
    array.forEach (fruta => 
        console.log(fruta));
}

imprimirArrayForEach(["Manzana","Platano","Cereza"])
*/
//Ejercicio 14
/*
function arrayPositivo(array){
    return array.every(number => number>0);
}
let array=[1,2,3,4];
let array2=[1,-2,3,4];
console.log(arrayPositivo(array));
console.log(arrayPositivo(array2));
*/
//Ejercicio 15
/*
function comprobarUno(array){
    return array.some(number => number %2==0);
}

let array=[1,3,5,7];
let array2=[1,3,4,7];

console.log(comprobarUno(array));
console.log(comprobarUno(array2));
*/
//Ejercicio 16
/*
function sumaArray(array){
    return array.reduce((cont, number) => cont+number,0);
}
let array= [1,2,3,4,5];
console.log(sumaArray(array));
*/
//Ejercicio 17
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
function precioMinimo(array, minimPrice){
    return array.filter(object => object.price >= minimPrice).map(object => object.name.toUpperCase());
}

console.log(precioMinimo(objects, 1.50));
*/
//Ejercicio 18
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

function calculoStock(array){
    const arrayStock = array.filter(object => object.stock > 0);
    if(arrayStock.lenght===0){
        return 0;
    }
    const sumaPrecio= arrayStock.reduce((contador, product)=> contador + product.price, 0);
    return sumaPrecio/arrayStock.length;
}

console.log(calculoStock(objects));
*/