const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

// Load tasks on page load
window.onload = () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTask(task.text, task.completed));
};

// Add task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text === "") return;

  createTask(text, false);
  updateStorage();
  taskInput.value = "";
});

// Create task element
function createTask(text, completed) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.className = "task-text";
  span.innerText = text;

  // Toggle complete
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateStorage();
  });

  // Edit task (double click)
  span.addEventListener("dblclick", () => {
    const input = document.createElement("input");
    input.type = "text";
    input.value = span.innerText;
    input.className = "edit-input";

    li.replaceChild(input, span);
    input.focus();

    function saveEdit() {
      span.innerText = input.value.trim() || span.innerText;
      li.replaceChild(span, input);
      updateStorage();
    }

    input.addEventListener("blur", saveEdit);
    input.addEventListener("keypress", e => {
      if (e.key === "Enter") saveEdit();
    });
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.innerText = "X";
  delBtn.onclick = (e) => {
    e.stopPropagation();
    li.remove();
    updateStorage();
  };

  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}

// Update localStorage
function updateStorage() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector(".task-text").innerText,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Filters
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    document.querySelectorAll("#taskList li").forEach(task => {
      if (filter === "all") task.style.display = "flex";
      else if (filter === "completed")
        task.style.display = task.classList.contains("completed") ? "flex" : "none";
      else
        task.style.display = task.classList.contains("completed") ? "none" : "flex";
    });
  });
});
