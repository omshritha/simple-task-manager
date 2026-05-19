// Task list array
let tasks = [];

// Load tasks from localStorage when app starts
function loadTasks() {
  const stored = localStorage.getItem("tasks");
  if (stored) tasks = JSON.parse(stored);
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks on the page with filter
function renderTasks(filter = "all") {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    if (
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "pending" && !task.completed)
    ) {
      list.innerHTML += `
        <li class="${task.completed ? 'completed' : ''}">
          ${task.text}
          <button onclick="toggleComplete(${index})">✔</button>
          <button onclick="editTask(${index})">Edit</button>
          <button onclick="deleteTask(${index})">Delete</button>
        </li>
      `;
    }
  });
}

// Add a new task
function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() !== "") {
    tasks.push({ text: input.value, completed: false });
    input.value = "";
    saveTasks();
    renderTasks();
  }
}

// Edit an existing task
function editTask(index) {
  const newText = prompt("Edit your task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText;
    saveTasks();
    renderTasks();
  }
}

// Delete a task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Toggle task completion
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Filter tasks
function setFilter(filter) {
  renderTasks(filter);
}

// Initialize app
loadTasks();
renderTasks();
