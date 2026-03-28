"use strict";
// Add a task
const addButton = document.getElementById("add");
const tasksDiv = document.getElementById("task list");
addButton.addEventListener("click", function () {
    const addInput = document.getElementById("addInput").value;
    if (tasksDiv.innerText === "Nothing to do yet") {
        tasksDiv.innerHTML = "<input type='checkbox'>" + addInput;
    }
    else {
        tasksDiv.innerHTML = "<input type='checkbox'>" + addInput + "<br>" + tasksDiv.innerHTML;
    }
});
