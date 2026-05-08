function showNotification(message){

let note = document.getElementById("notification");

note.innerText = message;
note.classList.add("show");

setTimeout(function(){
note.classList.remove("show");
},2000);

}
function addTask(){

let input = document.getElementById("taskInput");
let task = input.value;

if(task === ""){
alert("Please enter a task");
return;
}

let li = document.createElement("li");

li.innerHTML = task;

let delBtn = document.createElement("button");

delBtn.innerText = "Delete";
delBtn.className = "delete";

delBtn.onclick = function(){
li.remove();
showNotification("Task deleted");
}

li.appendChild(delBtn);

document.getElementById("taskList").appendChild(li);

input.value = "";

showNotification("Task added");
}