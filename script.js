console.debug("script.js loaded");

let tasks = []

const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const listDone = document.getElementById("taskdoneList");

button.addEventListener("click", function() {
    const taskText = input.value;
    console.log(taskText);
    if (taskText.trim() == "") {
        return;
    };

    const li = document.createElement("li")

    const toggle = document.createElement("button");
    toggle.textContent = "Done";
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    tasks.push(taskText);

    li.textContent = taskText;
    li.appendChild(toggle);
    li.appendChild(deleteBtn);

    list.appendChild(li);

    input.value = "";

    toggle.addEventListener("click", function() {
        if(li.parentElement === list) {
            listDone.appendChild(li);
            toggle.textContent = "Undo";
        } else {
            list.appendChild(li);
            toggle.textContent = "Done";

        }
    });

    deleteBtn.addEventListener("click", function() {
        li.remove();
    })

});



