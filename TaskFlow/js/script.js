// ===========================================
// 1. Select DOM Elements
// ===========================================
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskCategory = document.querySelector("#task-category");
const formMessage = document.querySelector("#form-message");

const taskList = document.querySelector("#task-list");
const totalCount = document.querySelector("#total-count");
const completedCount = document.querySelector("#completed-count");
const pendingCount = document.querySelector("#pending-count");

const filterButtons = document.querySelectorAll(".filter-btn");

// ===========================================
// 2. Data: Array of Task Objects
// ===========================================
let tasks = [
  { id: 1, title: "Learn JavaScript", category: "Study", completed: true },
  { id: 2, title: "Complete mini project", category: "Development", completed: false },
  { id: 3, title: "Practice CSS Grid", category: "Learning", completed: false }
];

let currentFilter = "all"; // "all" | "completed" | "pending"
let nextId = 4;

// ===========================================
// 3. Update Summary Counts (Total, Completed, Pending)
// ===========================================
function updateCounts() {
  let completed = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      completed++;
    }
  }

  const total = tasks.length;
  const pending = total - completed;

  totalCount.textContent = total;
  completedCount.textContent = completed;
  pendingCount.textContent = pending;
}

// ===========================================
// 4. Render Tasks Using a Loop & DOM Manipulation
// ===========================================
function renderTasks() {
  // Clear old task cards first
  taskList.innerHTML = "";

  // Collect tasks that match the selected filter
  const visibleTasks = [];

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    if (currentFilter === "all") {
      visibleTasks.push(task);
    } else if (currentFilter === "completed" && task.completed) {
      visibleTasks.push(task);
    } else if (currentFilter === "pending" && !task.completed) {
      visibleTasks.push(task);
    }
  }

  // Show a friendly message if no tasks match
  if (visibleTasks.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "empty-message";
    emptyMsg.textContent = "No tasks found for this filter.";
    taskList.appendChild(emptyMsg);
    updateCounts();
    return;
  }

  // Create and append a card for each visible task
  for (let i = 0; i < visibleTasks.length; i++) {
    const task = visibleTasks[i];

    // Main card container
    const card = document.createElement("article");
    card.className = "task-card";
    if (task.completed) {
      card.classList.add("completed");
    }

    // Left side: title + badges
    const info = document.createElement("div");
    info.className = "task-info";

    const title = document.createElement("h3");
    title.className = "task-title";
    title.textContent = task.title;

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const categoryBadge = document.createElement("span");
    categoryBadge.className = "badge badge-category";
    categoryBadge.textContent = task.category;

    const statusBadge = document.createElement("span");
    statusBadge.className = task.completed ? "badge badge-done" : "badge badge-pending";
    statusBadge.textContent = task.completed ? "Done" : "Pending";

    meta.appendChild(categoryBadge);
    meta.appendChild(statusBadge);

    info.appendChild(title);
    info.appendChild(meta);

    // Right side: Complete/Undo and Delete buttons
    const actions = document.createElement("div");
    actions.className = "task-actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "btn btn-complete";
    toggleBtn.textContent = task.completed ? "Undo" : "Done";
    toggleBtn.addEventListener("click", () => {
      toggleTask(task.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      deleteTask(task.id);
    });

    actions.appendChild(toggleBtn);
    actions.appendChild(deleteBtn);

    // Put everything inside the card, then add to the page
    card.appendChild(info);
    card.appendChild(actions);
    taskList.appendChild(card);
  }

  updateCounts();
}

// ===========================================
// 5. Task Actions (Add, Complete/Undo, Delete)
// ===========================================
function addTask(title, category) {
  const newTask = {
    id: nextId,
    title: title,
    category: category,
    completed: false
  };

  nextId++;
  tasks.push(newTask);
  renderTasks();
}

function toggleTask(taskId) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === taskId) {
      tasks[i].completed = !tasks[i].completed;
      break;
    }
  }

  renderTasks();
}

function deleteTask(taskId) {
  const updatedTasks = [];

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== taskId) {
      updatedTasks.push(tasks[i]);
    }
  }

  tasks = updatedTasks;
  renderTasks();
}

// ===========================================
// 6. Event Listeners
// ===========================================

// Handle form submit to add a new task
taskForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Stop page from reloading

  const title = taskInput.value.trim();
  const category = taskCategory.value;

  if (title === "") {
    formMessage.textContent = "Please enter a task name.";
    return;
  }

  formMessage.textContent = "";
  addTask(title, category);
  taskInput.value = "";
  taskInput.focus();
});

// Handle filter button clicks
for (let i = 0; i < filterButtons.length; i++) {
  const button = filterButtons[i];

  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    // Remove "active" class from all buttons, add it to clicked one
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    button.classList.add("active");

    renderTasks();
  });
}

// Initial render when the page loads
renderTasks();
