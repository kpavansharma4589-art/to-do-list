async function addTask() {

    const input = document.getElementById("taskInput");

    await fetch("/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: input.value })
    });

    input.value = "";
    loadTasks();
}

async function deleteTask(id) {

    await fetch(`/tasks/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

async function toggleTask(id) {

    await fetch(`/tasks/${id}`, {
        method: "PUT"
    });

    loadTasks();
}

async function loadTasks() {

    const res = await fetch("/tasks");
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onclick = () => toggleTask(task._id);

        const span = document.createElement("span");
        span.innerText = task.title;

        if(task.completed){
            span.style.textDecoration = "line-through";
        }

        const btn = document.createElement("button");
        btn.innerText = "Delete";
        btn.onclick = () => deleteTask(task._id);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btn);

        list.appendChild(li);

    });
}

loadTasks();