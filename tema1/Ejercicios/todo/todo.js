const ulTodoList = document.getElementById("todo-list");
let inputTask = document.getElementById('new-task');

function buttonInsertTask () {
    let newTask = inputTask.value.trim();
    if (!getlistTasks().includes(newTask)) {
        insertTask(newTask);
    }
}
function insertTask(newTask) {
        let liTask = document.createElement('li');
        liTask.textContent = newTask;
        liTask.onclick = () => liTask.classList.toggle('selected');
        liTask.ondblclick = () => deleteTask(liTask);
        ulTodoList.appendChild(liTask);
}

function deleteTask(task){
    task.remove();
}

function getlistTasks() {
    return [...ulTodoList.querySelectorAll('li')].map(  li => li.textContent);
}

function sortTasks() {
    let LiListTasks= [...ulTodoList.querySelectorAll('li')];
    LiListTasks.sort((LiA, LiB) => LiA.textContent.localeCompare(LiB.textContent));
    LiListTasks.forEach(li => {
        ulTodoList.appendChild(li);
    });
}

function setSelected(select=true){
    let LiListTasks= [...ulTodoList.querySelectorAll('li')];

    LiListTasks.forEach( li =>{
        if(select){   
            li.classList.add('selected');
        } else{
            li.classList.remove('selected');
        }
    });
}

function cleanSelected(){
    let LiListTasks= [...ulTodoList.querySelectorAll('li.selected')];

    LiListTasks.forEach( li =>{ 
            li.remove();
        });
    }