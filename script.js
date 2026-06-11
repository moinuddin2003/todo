let todos = []

function addTask(text){
    let task = {
        id: todos.length,
        text:text,
        completed:false
    }
    todos.push(task)
    renderTasks()

    console.log(todos);
}

function updateRemaining(){
    let remaining = todos.filter(task => task.completed === false).length
    document.getElementById("remaining").textContent = "Your remaining todos: " + remaining
}


let input = document.getElementById("addNewTask");
let button = document.getElementById ("addIcon")

button.addEventListener("click" , function(){
    const inputValue = input.value;
    addTask(inputValue);
    input.value = ""
})

function renderTasks(){
    let ul = document.getElementById("taskList")
    ul.innerHTML = ""

    todos.forEach(function (task){
    let li = document.createElement('li');
    li.innerHTML = 
    `
    <input type = "checkbox" data-id = "${task.id}" ${task.completed ? 'checked' : ''} />
    <span class="flex-1 mx-3" data-id="${task.id}" >${task.text}</span>
    <i class="fa-solid fa-pen-to-square" data-id="${task.id}"></i>
            <i class="fa-solid fa-x" data-id = "${task.id}"></i>
    `
    li.className = "flex items-center bg-white rounded-2xl px-4 py-3 mb-2 shadow-sm"
    
    ul.appendChild(li)

    if(task.completed) {
        li.querySelector('span').style.textDecoration = 'line-through'
}

    li.querySelector('.fa-x').addEventListener('click', function(){
        let id = parseInt(this.dataset.id)
        todos = todos.filter( task => task.id != id)
        renderTasks()
    })

    li.querySelector('input').addEventListener('change', function() {
    let id = parseInt(this.dataset.id)
    todos = todos.map(task => task.id === id ? {...task, completed: !task.completed} : task)
    renderTasks()
    })

    li.querySelector('.fa-pen-to-square').addEventListener('click', function(){
    let span = li.querySelector('span')
    let id = parseInt(this.dataset.id)
    span.contentEditable = "true"
    span.focus()

    span.addEventListener('blur', function(){
        todos = todos.map(task => task.id === id ? {...task , text:span.textContent} : task)
        renderTasks()
    })
})

    })  

    updateRemaining()

    let quotes = ["\"Doing what you love is the cornerstone of having abundance in your life.\" - Wayne Dyer"]
    document.getElementById("quotes").textContent = quotes[0]
}