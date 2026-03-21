

console.debug("script.js loaded");

let tasks = []

const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const listDone = document.getElementById("taskdoneList");

function createTaskElement(task, index){
    const li = document.createElement("li")
    const toggle = document.createElement("button");
    toggle.textContent = "Done";
    const deleteBtn = document.createElement("button");
    const textSpan = document.createElement("span");
    deleteBtn.textContent = "Delete";
    li.dataset.index = index;

    textSpan.textContent = task.text;

    li.appendChild(textSpan);
    li.appendChild(toggle);
    li.appendChild(deleteBtn);

    if (task.done) {
        listDone.appendChild(li);
        toggle.textContent = "Undo"
    }else {
        list.appendChild(li);
        toggle.textContent = "Done"
    }


    toggle.addEventListener("click", function() {
        const index = Number(li.dataset.index);
        if(li.parentElement === list) {
            listDone.appendChild(li);
            toggle.textContent = "Undo";

            tasks[index].done = true;
            localStorage.setItem("tasks", JSON.stringify(tasks));


        } else {
            list.appendChild(li);
            toggle.textContent = "Done";
            tasks[index].done = false;
            localStorage.setItem("tasks", JSON.stringify(tasks));

        }
    });

    deleteBtn.addEventListener("click", function() {
        const index = Number(li.dataset.index);
        tasks.splice(index, 1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        li.remove();
        const allItems = [...list.children, ...listDone.children]
        allItems.forEach((element, newIndex) => {
            element.dataset.index = newIndex;
        });
    })

}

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

    localStorage.setItem("tasks", JSON.stringify(tasks));

    createTaskElement(task, tasks.length - 1)


    input.value = "";


});

const saved = localStorage.getItem("tasks");
if(saved) {
    tasks = JSON.parse(saved);
}

tasks.forEach((task, index) => {
    createTaskElement(task, index)
});