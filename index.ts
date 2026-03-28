// Add a task
const addButton: HTMLButtonElement = document.getElementById("add") as HTMLButtonElement;
const tasksDiv: HTMLDivElement = document.getElementById("task list") as HTMLDivElement;

addButton.addEventListener("click", function () {
    const addInput: string = (document.getElementById("addInput") as HTMLInputElement).value;

    if (tasksDiv.innerText === "Nothing to do yet") {
        tasksDiv.innerHTML = addInput;
    }
    else {
        tasksDiv.innerHTML = addInput + "<br>" + tasksDiv.innerHTML;
    }
})