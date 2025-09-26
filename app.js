//

const form = document.querySelector("#todoAddForm");
const addInput = document.querySelector("#todoName");
const todoList = document.querySelector(".list-group");
const firstCardBody = document.querySelectorAll(".list-group")[0];
const secondCardBody = document.querySelectorAll(".list-group")[1];
const clearButton = document.querySelector("#todoClearButton");

runEvents();

function runEvents() {
form.addEventListener("submit",addTodo)
}

function addTodo(e) {
    const inputText = addInput.value.trim();
    if(inputText==null || inputText=="") {
        alert("Lütfen bir değer giriniz!");
    }else {
        //arayüze ekleme
        addTodoUI(inputText);
        //storage'e ekleme
        addTodoStroge(inputText)
    }
    console.log("submit event çalıştı")
 e.preventDefault();
}


function addTodoUI(newTodo) {
const li= document.createElement("li");
li.className="list-group-item d-flex justify-content-between";
li.textContent=newTodo;

const a = document.createElement("a");
a.href="#";
a.className="delete-item";

const i = document.createElement("i")
i.className="fa fa-remove";

a.appendChild(i);
li.appendChild(a);
todoList.appendChild(li);
}

function addTodoStroge(newtodoStorage){
checkTodosFromStorage();
todos.push(newtodoStorage);
localStorage.setItem("todos",JSON.stringify(todos))
}

let todos=[];
function checkTodosFromStorage(){
 
if(localStorage.getItem("todos")===null) {
           todos = [];
} else {
    todos = JSON.parse(localStorage.getItem("todos"));
}

}
   