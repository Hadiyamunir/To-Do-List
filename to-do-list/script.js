const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const modal = document.getElementById("confirmModal");
const confirmYes = document.getElementById("confirmYes");
const confirmNo = document.getElementById("confirmNo");

let deleteTarget = null;

const pastelColors = [
  "#ffadad", "#ffd6a5", "#fdffb6",
  "#caffbf", "#9bf6ff", "#a0c4ff",
  "#bdb2ff", "#ffc6ff", "#FFD6C4" 
];

document.addEventListener("DOMContentLoaded", loadTasks);

// add task
addBtn.addEventListener("click", handleAdd);

taskInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") handleAdd();
});

function handleAdd(){
  const text = taskInput.value.trim();
  if (!text) {
    alert("Please enter a task!");
    return;
  }
  createTaskCard(text, false);
  saveTask(text, false);
  taskInput.value = "";
  taskInput.focus();
}

// create card element and append
function createTaskCard(text, completed){
  const card = document.createElement("div");
  card.className = "task-card";
  if (completed) card.classList.add("completed");

  // random pastel
  card.style.background = pastelColors[Math.floor(Math.random()*pastelColors.length)];

  // text
  const p = document.createElement("p");
  p.textContent = text;
  card.appendChild(p);

  // completed label 
  if (completed) {
    const label = document.createElement("div");
    label.className = "completed-label";
    label.textContent = "Completed!";
    card.appendChild(label);
  }

  // delete button
  const del = document.createElement("button");
  del.className = "delete-btn";
  del.textContent = "✖";
  del.addEventListener("click", (e) => {
    e.stopPropagation(); 
    deleteTarget = { card, text };
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden","false");
  });

  card.appendChild(del);

  card.addEventListener("click", () => toggleComplete(card, text));

  taskList.prepend(card); 
}

function toggleComplete(card, text){
  card.classList.toggle("completed");
  const isCompleted = card.classList.contains("completed");

  if (isCompleted) {
    if (!card.querySelector(".completed-label")) {
      const label = document.createElement("div");
      label.className = "completed-label";
      const captions = [
        "Done!",
        "Task complete!"
      ];
      label.textContent = captions[Math.floor(Math.random()*captions.length)];
      card.appendChild(label);
    }
  } else {
    const lab = card.querySelector(".completed-label");
    if (lab) lab.remove();
  }

  updateTaskStatus(text, isCompleted);
}

// confirm delete
confirmYes.addEventListener("click", () => {
  if (deleteTarget) {
    deleteTarget.card.remove();
    deleteTask(deleteTarget.text);
    deleteTarget = null;
  }
  modal.style.display = "none";
  modal.setAttribute("aria-hidden","true");
});

confirmNo.addEventListener("click", () => {
  deleteTarget = null;
  modal.style.display = "none";
  modal.setAttribute("aria-hidden","true");
});

// local storage
function saveTask(text, completed){
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text, completed });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(t => createTaskCard(t.text, t.completed));
}

function deleteTask(text){
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t.text !== text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskStatus(text, completed){
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(t => t.text === text ? { ...t, completed } : t);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
