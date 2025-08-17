const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

//Add a task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("deleteBtn");

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

//complete + delete
taskList.addEventListener("click", function(e) {
  if (e.target.tagName === "INPUT" && e.target.type === "checkbox") {
    e.target.parentElement.classList.toggle("completed");
  }

  if (e.target.classList.contains("deleteBtn")) {
    e.target.parentElement.remove();
  }
});
