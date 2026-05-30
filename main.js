let taskInput = document.getElementById("taskInput");
let todoList = document.getElementById("todoList");

let todos = [];



function renderTodos() {

    todoList.innerHTML = "";

    todos.forEach((todo, index) => {

        let task = document.createElement("div");
        task.classList.add("task");

        let left = document.createElement("div");
        left.classList.add("left");

        

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            todo.completed = !todo.completed;
            renderTodos();
        });

        

        let text = document.createElement("p");
        text.textContent = todo.title;

        if (todo.completed) {
            text.classList.add("completed");
        }

        

        text.addEventListener("dblclick", () => {

            let oldValue = todo.title;

            let editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = todo.title;
            editInput.classList.add("edit-input");

            left.replaceChild(editInput, text);

            editInput.focus();

            editInput.addEventListener("keydown", (e) => {

                

                if (e.key === "Enter") {

                    let value = editInput.value.trim();

                    if (value !== "") {
                        todo.title = value;
                    }

                    renderTodos();
                }

                

                if (e.key === "Escape") {
                    todo.title = oldValue;
                    renderTodos();
                }

            });

        });

        

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", () => {
            todos.splice(index, 1);
            renderTodos();
        });

        left.append(checkbox, text);

        task.append(left, deleteBtn);

        todoList.append(task);

    });

}



function addTask() {

    let value = taskInput.value.trim();

    

    if (value === "") return;

    todos.push({
        title: value,
        completed: false
    });

    

    taskInput.value = "";

    renderTodos();
}



taskInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        addTask();
    }

});