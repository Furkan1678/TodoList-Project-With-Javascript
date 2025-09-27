//

const form = document.querySelector("#todoAddForm");
const addInput = document.querySelector("#todoName");
const todoList = document.querySelector(".list-group");
const firstCardBody = document.querySelectorAll(".card-body")[0];
const secondCardBody = document.querySelectorAll(".card-body")[1];
const clearButton = document.querySelector("#todoClearButton");
const filterInput = document.querySelector("#todoSearch");

runEvents();

function pageLoaded() {
    checkTodosFromStorage();
    todos.forEach(function(todo) {
     addTodoUI(todo)
    });
}

function filter(e) {
const filterValue = e.target.value.toLowerCase().trim();
const todoListesi = document.querySelectorAll(".list-group-item");
if(todoListesi.length>0) {
     todoListesi.forEach(function(todo){
              if(todo.textContent.toLowerCase().trim().includes(filterValue)) {
                todo.setAttribute("style","display: block");
              }else {
                todo.setAttribute("style","display: none !important");
              }
     });
}else {
    showAlert("danger","Filtreleme yapmak için en az bir todo olmalıdır!!")
}
}



function allTodosEverywhere() {
    const todoListesi = document.querySelectorAll(".list-group-item");
    if(todoListesi.length>0) {
        //ekrandan silme
      todoListesi.forEach(function(todo){
         todo.remove();
      });
      //storage'densilme
      todos=[];
      localStorage.setItem("todos",JSON.stringify(todos))
      showAlert("success","Başarılı bir şekilde silindi.")
    }else {
        showAlert("danger","Silmek İçin En az bir Todo olmalıdır")
    }
}

function runEvents() {
form.addEventListener("submit",addTodo);
document.addEventListener("DOMContentLoaded",pageLoaded);
secondCardBody.addEventListener("click",removeTodoUI)
clearButton.addEventListener("click",allTodosEverywhere)
filterInput.addEventListener("keyup",filter)
}

function addTodo(e) {
    const inputText = addInput.value.trim();
    if(inputText==null || inputText=="") {
          // ekrana Başarısız mesaj 
        showAlert("warning","Todo Boş Bırakmayınız.");
    }else {
        //arayüze ekleme
        addTodoUI(inputText);
        //storage'e ekleme
        addTodoStroge(inputText)
        // ekrana Başarı mesaj 
        showAlert("success","Todo Başarılı bir şekilde Eklendi.");
    }
    console.log("submit event çalıştı")
 e.preventDefault();
}

function removeTodoUI(e) {
if(e.target.className==="fa fa-remove") {
    //ekrandan yani UI tarafından silme
   const todo = e.target.parentElement.parentElement;
   todo.remove();
     //stroge yani Local Storage tarafından silme
     removeTodoStroge(todo.textContent)
      showAlert("success","başarılı bir şekilde silindi")
}
}

function removeTodoStroge(removeTodo) {
 checkTodosFromStorage();
 todos.forEach(function(todo,index){
    if(removeTodo==todo){
        todos.splice(index,1)
    }
 })
 localStorage.setItem("todos",JSON.stringify(todos))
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
   

function showAlert(type,message) {
// <div class="alert alert-success" role="alert">
//   A simple success alert—check it out!
// </div>
const div = document.createElement("div");
div.className="alert alert-"+type;
div.textContent= message;
firstCardBody.appendChild(div)
setTimeout(function() {
 div.remove();
},2500);
}


