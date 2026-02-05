let todos = JSON.parse(localStorage.getItem("todos")) || [];

const input = document.getElementById("todo")
const addbtn = document.getElementById("addbtn")
const list = document.getElementById("todolist")

function ToDo(){
    list.innerHTML = "";

    todos.forEach((todo , index) => {
        const li = document.createElement("li");

        li.innerHTML = `<span> ${todo.text}</span>
        <div>
        <button onclick = "editTodo(${index})" >edit</button>
        <button onclick = "deleteTodo(${index})" >delete</button>
        </div>
       `
        list.appendChild(li);
    });

    localStorage.setItem("todos" , JSON.stringify(todos));
}

//add todo

addbtn.addEventListener("click", () => {
  if (input.value === "") return alert("কিছু লিখো 😅");

  todos.push({
    text: input.value
  });

  input.value = "";
  ToDo();
});


//delete

function deleteTodo(index){
    todos.splice(index,1);
    ToDo();
}

//edit

function editTodo(index){
    const newTask = prompt("edit task :" , todos[index].text)
    if(newTask!==null){
        todos[index].text = newTask;
        ToDo()
    }
}

ToDo();