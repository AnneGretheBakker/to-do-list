// Get elements
const addButton = document.getElementById("add") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;
const addInput = document.getElementById("addInput") as HTMLInputElement;

// Save tasks
function save() {
    const tasks = document.querySelectorAll(".listItem");
    const tasksArray: {name: string, checked: boolean}[] = [];

    if (tasks.length < 1) {
        localStorage.removeItem("tasks");
    }

    tasks.forEach(task => {
        const name: string = (task.children[1] as HTMLSpanElement).innerText;
        const checkbox: boolean = (task.children[0] as HTMLInputElement).checked;
        tasksArray.push({ name: name, checked: checkbox })
    });

    localStorage.setItem("tasks", JSON.stringify(tasksArray));
}

// Load tasks
function load() {
    const storedItems: {name: string, checked: boolean}[] | "[]" = JSON.parse(localStorage.getItem("tasks") || "[]");

    if (storedItems === "[]") return;

    storedItems.forEach(storedItem => {
       add(storedItem.name, storedItem.checked);
    });
}

// Remove or add the empty message
function updateEmptyMessage() {
    const emptyMsg = document.getElementById("emptyMessage");
    const hasItems = taskList?.children.length > 0;

    if (!hasItems && !emptyMsg) {
        const msg = document.createElement("li");
        msg.id = "emptyMessage";
        msg.textContent = "Nothing to do yet";
        taskList?.appendChild(msg);
    } else if (hasItems && emptyMsg) {
        emptyMsg.remove();
    }
}

// Delete tasks
function deleteTask(id: string) {
    const li = document.getElementById(id);
    li?.remove();
    updateEmptyMessage();
    save();
}

// Add new task
function add(name: string, checked: boolean) {
    // Remove empty message if it exists
    const emptyMsg = document.getElementById("emptyMessage");
    if (emptyMsg) emptyMsg.remove();

    // Get next ID
    const nextId = (taskList.children.length + 1).toString();

    // Create <li>
    const li = document.createElement("li");
    li.id = nextId;
    li.className = "listItem";

    // Checkbox
    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = checked;

    // Editable span
    const span = document.createElement("span");
    span.contentEditable = "true";
    span.textContent = name;

    if (chk.checked) {
        span.innerHTML = "<s>" + span.innerText + "</s>";
    }
    else {
        span.innerHTML = span.innerText;
    }

    chk.addEventListener("click", function () {
        if (chk.checked) {
            span.innerHTML = "<s>" + span.innerText + "</s>";
        }
        else {
            span.innerHTML = span.innerText;
        }
        save();
    })

    // Can't add enters to task name
    span.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            span.blur();
        }
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "deleteButton";
    deleteBtn.id = `delete${nextId}`;
    deleteBtn.addEventListener("click", () => deleteTask(nextId));

    // Assemble
    li.appendChild(chk);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Insert at the beginning (like your original prepend)
    taskList.insertBefore(li, taskList.firstChild);
}

addButton.addEventListener("click", () => {
    const taskText = addInput.value.trim();
    if (taskText === "") return;

    add(taskText, false);

    // Clear input
    addInput.value = "";

    save();
});

// Initial empty message
updateEmptyMessage();
load();
