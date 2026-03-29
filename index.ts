// Add a task
const addButton: HTMLButtonElement = document.getElementById("add") as HTMLButtonElement;
const tasksDiv: HTMLDivElement = document.getElementById("task list") as HTMLDivElement;

addButton.addEventListener("click", function () {
    console.log(tasksDiv.innerHTML);;
    const addInput: string = (document.getElementById("addInput") as HTMLInputElement).value;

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
})
