"use strict";
// // Add a task
// const addButton: HTMLButtonElement = document.getElementById("add") as HTMLButtonElement;
//
// addButton.addEventListener("click", function () {
//     const tasksDiv: HTMLDivElement = document.getElementById("task list") as HTMLDivElement;
//     const addInput: string = (document.getElementById("addInput") as HTMLInputElement).value;
//
//     const deleteBtn = document.createElement("button");
//     deleteBtn.textContent = "Delete";
//     deleteBtn.className = "deleteButton";
//
//     if (tasksDiv.innerText === "Nothing to do yet") {
//         deleteBtn.id = "delete1";
//
//         deleteBtn.addEventListener("click", () => {
//             deleteTask("1");
//         });
//
//         tasksDiv.innerHTML = "<li id='1' class='listItem'><input type='checkbox'><span contenteditable='true'>" +
//             addInput + "</span>" + "</li>";
//
//         document.getElementById("1")!.appendChild(deleteBtn);
//     }
//     else {
//         const listItemsAmount = document.querySelectorAll(".listItem").length;
//         deleteBtn.id = "delete" + (listItemsAmount + 1);
//
//         deleteBtn.addEventListener("click", () => {
//             deleteTask((listItemsAmount + 1).toString());
//         });
//
//         tasksDiv.innerHTML += "<li id='" + (listItemsAmount + 1) + "' class='listItem'><input type='checkbox'>" +
//             "<span contenteditable='true'>" + addInput + "</span></li>"
//
//         document.getElementById((listItemsAmount + 1).toString())!.appendChild(deleteBtn);
//     }
// })
//
// // Delete tasks
// function deleteTask(id:string) {
//     const li = document.getElementById(id)
//     li!.remove();
// }
const addButton = document.getElementById("add");
const taskList = document.getElementById("taskList");
const addInput = document.getElementById("addInput");
console.log("taskList element:", taskList);
// Helper to update the "Nothing to do yet" message
function updateEmptyMessage() {
    const emptyMsg = document.getElementById("emptyMessage");
    const hasItems = taskList?.children.length > 0;
    if (!hasItems && !emptyMsg) {
        const msg = document.createElement("li");
        msg.id = "emptyMessage";
        msg.textContent = "Nothing to do yet";
        taskList?.appendChild(msg);
    }
    else if (hasItems && emptyMsg) {
        emptyMsg.remove();
    }
}
// Delete function
function deleteTask(id) {
    const li = document.getElementById(id);
    li?.remove();
    updateEmptyMessage();
}
// Add new task
addButton.addEventListener("click", () => {
    const taskText = addInput.value.trim();
    if (taskText === "")
        return;
    // Remove empty message if it exists
    const emptyMsg = document.getElementById("emptyMessage");
    if (emptyMsg)
        emptyMsg.remove();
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
