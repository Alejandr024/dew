const MainContainer= document.getElementById('container');
const inputContainers= document.getElementById('block-number');

function createContainers() {
    let numberContainers= inputContainers.value;
    for(let i=0; i<numberContainers; i++){
        createInput('red');
    }
}

function createInput(color){
    const block= document.createElement('div');
    block.classList.add('block', color);
    MainContainer.appendChild(block);
}

//hacer wue se genere CADA bloque un color distinto