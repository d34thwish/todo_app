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

    const task = {
        text: taskText,
        done: false
    }

    tasks.push(task);


    const li = document.createElement("li")

    li.dataset.index = tasks.length - 1;


    const toggle = document.createElement("button");
    toggle.textContent = "Done";
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";


    li.textContent = taskText;
    li.appendChild(toggle);
    li.appendChild(deleteBtn);

    list.appendChild(li);

    input.value = "";

    toggle.addEventListener("click", function() {
        if(li.parentElement === list) {
            listDone.appendChild(li);
            toggle.textContent = "Undo";
            const index = Number(li.dataset.index);

            tasks[index].done = true;

        } else {
            list.appendChild(li);
            toggle.textContent = "Done";
            const index = Number(li.dataset.index);

            tasks[index].done = false;
        

        }
    });

    deleteBtn.addEventListener("click", function() {
        li.remove();
        const index = Number(li.dataset.index);
        tasks.splice(index, 1);

        const allItems = [...list.children, ...listDone.children]
        allItems.forEach((element, newIndex) => {
            element.dataset.index = newIndex;
        });
    })

});



