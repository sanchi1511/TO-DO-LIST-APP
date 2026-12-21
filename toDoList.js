const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const deleteTaskBtn = document.getElementById("deleteTaskBtn");
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const item = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const taskText = document.createElement("span");
  taskText.textContent = text;

  checkbox.addEventListener("change", () => {
    taskText.style.textDecoration = checkbox.checked ? "line-through" : "none";
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.addEventListener("click", () => item.remove());

  item.append(checkbox, taskText, deleteBtn);
  taskList.appendChild(item);
  taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});
