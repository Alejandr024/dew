const imagen= document.querySelector('img');

function play(){
    let numero =  Math.floor(Math.random() * 6) + 1;
    imagen.src= `IMG/dice${numero}.gif`;
}