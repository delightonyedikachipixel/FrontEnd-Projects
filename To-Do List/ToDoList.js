const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const taskList = document.getElementById("taskList");

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

addTaskBtn.addEventListener("click", addTask);

function addTask() {

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const today = new Date();

    const task = {
        id: Date.now(),
        text: taskText,
        day: today.toLocaleDateString("en-US", {
            weekday: "long"
        }),
        date: today.toLocaleDateString()
    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    taskInput.value = "";
}

function displayTasks(taskArray = tasks){

    taskList.innerHTML = "";

    taskArray.forEach(task => {

        const li = document.createElement("li");

        li.classList.add("task");

        li.innerHTML = `
            <div class="taskInfo">

                <div class="taskHeader">

                    <input
                        type="radio"
                        class="check-box">

                    <strong>
                        ${task.text}
                    </strong>

                </div>

                <small>
                    ${task.day} | ${task.date}
                </small>

            </div>

            <button
                class="deleteBtn"
                onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

function deleteTask(id){

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    displayTasks();
}

searchBtn.addEventListener("click", searchTask);

function searchTask(){

    const searchText =
        searchInput.value.toLowerCase();

    const filteredTasks =
        tasks.filter(task =>
            task.text
                .toLowerCase()
                .includes(searchText)
        );

    displayTasks(filteredTasks);
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

displayTasks();