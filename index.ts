// Get elements
const addButton = document.getElementById("add") as HTMLButtonElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;
const addInput = document.getElementById("addInput") as HTMLInputElement;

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
}

// Add new task
addButton.addEventListener("click", () => {
    const taskText = addInput.value.trim();
    if (taskText === "") return;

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

    // Editable span
    const span = document.createElement("span");
    span.contentEditable = "true";
    span.textContent = taskText;

    chk.addEventListener("click", function () {
        if (chk.checked) {
            span.innerHTML = "<s>" + span.innerText + "</s>";
        }
        else {
            span.innerHTML = span.innerText;
        }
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

    // Clear input
    addInput.value = "";
});

// Initial empty message
updateEmptyMessage();
