const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("todoList");
const filter = document.getElementById("filter");

let tasks = [];

addBtn.addEventListener("click", addTask);

function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        alert("Введите задачу!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        complete: false
    });

    taskInput.value = "";

    renderTasks();
}

filter.addEventListener("change", renderTasks);

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (filter.value === "done") {
        filteredTasks = tasks.filter(task => task.complete);
    }

    if (filter.value === "notDone") {
        filteredTasks = tasks.filter(task => !task.complete);
    }

    filteredTasks.forEach(task => {

        const div = document.createElement("div");
        div.classList.add("task");

        if (task.complete) {
            div.classList.add("done");
        } else {
            div.classList.add("not-done");
        }

        const title = document.createElement("span");
        title.textContent = task.text;

        const btn = document.createElement("button");
        btn.textContent = task.complete
            ? "Отменить"
            : "Выполнено";

        btn.addEventListener("click", () => {
            task.complete = !task.complete;
            renderTasks();
        });

        div.append(title, btn);

        taskList.append(div);
    });
}