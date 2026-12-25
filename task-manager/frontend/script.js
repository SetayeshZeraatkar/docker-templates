const API_URL = "http://localhost:5000";

async function loadTasks() {
const response = await fetch("${API_URL}/tasks");
const tasks = await response.json();

const taskList = document.getElementById("taskList");
taskList.innerHTML = "";

tasks.forEach(task => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.title;

    if (task.completed) {
        span.classList.add("completed");
    }

    span.onclick = () => completeTask(task.id);

    const button = document.createElement("button");
    button.textContent = "Delete";
    button.classList.add("delete-btn");
    button.onclick = () => deleteTask(task.id);

    li.appendChild(span);
    li.appendChild(button);

    taskList.appendChild(li);
});

}

async function addTask() {
const input = document.getElementById("taskInput");

if (!input.value.trim()) return;

await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        title: input.value
    })
});

input.value = "";
loadTasks();

}

async function completeTask(id) {
await fetch("${API_URL}/tasks/${id}", {
method: "PUT"
});

loadTasks();

}

async function deleteTask(id) {
await fetch("${API_URL}/tasks/${id}", {
method: "DELETE"
});

loadTasks();

}

loadTasks();
