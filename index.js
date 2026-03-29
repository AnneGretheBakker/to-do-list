"use strict";
// Add a task
const addButton = document.getElementById("add");
const tasksDiv = document.getElementById("task list");
addButton.addEventListener("click", function () {
    console.log(tasksDiv.innerHTML);
    ;
    const addInput = document.getElementById("addInput").value;
    if (tasksDiv.innerText === "Nothing to do yet") {
        tasksDiv.innerHTML = "<li id='1' class='listItem'><input type='checkbox'><span contenteditable='true'>" + addInput + "</span> </li>";
        console.log(tasksDiv.innerHTML);
    }
    else {
        const listItemsAmount = document.querySelectorAll(".listItem").length;
        tasksDiv.innerHTML = "<li id='" + (listItemsAmount + 1) + "' class='listItem'><input type='checkbox'><span contenteditable='true'>" +
            addInput + "</span> </li><br>" + tasksDiv.innerHTML;
        console.log(tasksDiv.innerHTML);
    }
});
