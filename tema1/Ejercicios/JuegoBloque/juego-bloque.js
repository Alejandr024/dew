const MainContainer= document.getElementById('container');
const inputContainers= document.getElementById('block-number');
const colors= ['blue','red','green'];

function createContainers() {
    let numberContainers= inputContainers.value;
    for(let i=0; i<numberContainers; i++){
        createRandomBlock();
    }
}

function createRandomBlock(){
    let random = Math.floor(Math.random() * colors.length);
    createInput(colors[random]);
}

function createInput(color){
    const block= document.createElement('div');
    block.classList.add('block', color);
    block.onclick = () =>{
        let cellList= [block];
        let next= block;
        let previous = block;
        while ((next = next.nextElementSibling) && next.classList.contains(color)) {
            cellList.push(next);
        }
        while ((previous = previous.previousElementSibling) && previous. classList.contains(color)) {
            cellList.push(previous);
        }
        if (cellList.length > 2) {
            cellList.forEach(cell => cell.remove());
            if(MainContainer.querySelectorAll('.block').length==0){
                alert("Has ganado!");                
            }
        }
    };
    MainContainer.appendChild(block);
    if(MainContainer.querySelectorAll('.block').length>100){
        alert("Has perdido!")
    }
}

//setInterval(createRandomBlock, 500);