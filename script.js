
const KEY = "simple-todo-manager";

const form = document.querySelector("#taskForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#tasks");
const empty = document.querySelector("#empty");

let tasks = JSON.parse(localStorage.getItem(KEY) || "[]");
let filter = "all";

// Save tasks
function save() {
    localStorage.setItem(KEY, JSON.stringify(tasks));
}

// Display tasks
function render() {
    const shown = tasks.filter(task =>
        filter === "all" ||
        (filter === "active" ? !task.done : task.done)
    );

    list.replaceChildren();

    shown.forEach(task => {
        const li = document.createElement("li");
        li.className = "task" + (task.done ? " done" : "");

        // Checkbox
        const check = document.createElement("input");
        check.type = "checkbox";
        check.checked = task.done;

        check.addEventListener("change", () => {
            task.done = check.checked;
            save();
            render();
        });

        // Task text
        const text = document.createElement("span");
        text.textContent = task.text;

        // Delete button
        const del = document.createElement("button");
        del.className = "delete";
        del.textContent = "Delete";
        del.type = "button";

        del.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            save();
            render();
        });

        li.append(check, text, del);
        list.append(li);
    });

    empty.hidden = shown.length !== 0;

    document.querySelector("#total").textContent =
        `${tasks.length} tasks`;

    document.querySelector("#remaining").textContent =
        `${tasks.filter(t => !t.done).length} remaining`;
}

// Add new task
form.addEventListener("submit", event => {
    event.preventDefault();

    const text = input.value.trim();

    if (!text) return;

    tasks.unshift({
        id: Date.now() + Math.random(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
    input.focus();
});

// Filter tasks
document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        filter = button.dataset.filter;

        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.toggle("active", btn === button);
        });

        render();
    });
});

// Clear completed tasks
document.querySelector("#clear").addEventListener("click", () => {
    tasks = tasks.filter(task => !task.done);

    save();
    render();
});

// Initial display
render();
