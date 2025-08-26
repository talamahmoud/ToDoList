const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function renderTasks() {
  taskList.innerHTML = "";
  const tasks = getTasks();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.dataset.index = index;

    const span = document.createElement("span");
    span.textContent = task.text;



    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deleteBtn");
    deleteBtn.dataset.index = index;

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

//Add Task 
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return ;

  const tasks = getTasks();
  tasks.push({ text: taskText, completed: false });
  saveTasks(tasks);

  taskInput.value = "";
  renderTasks();
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {

  if (e.key === "Enter") {
    addTask();
  }

});

// Complete + Delete
taskList.addEventListener("click", function (e) {
  const tasks = getTasks();

  if (e.target.type === "checkbox") {
    const index = e.target.dataset.index;
    tasks[index].completed = e.target.checked;
    saveTasks(tasks);
    renderTasks();
  }



  if (e.target.classList.contains("deleteBtn")) {
    const index = e.target.dataset.index;
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks();
  }
});
// Page Load
document.addEventListener("DOMContentLoaded", renderTasks);
