
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

const totalCount = document.querySelector("#totalCount");
const pendingCount = document.querySelector("#pendingCount");
const completedCount = document.querySelector("#completedCount");
const emptyMessage = document.querySelector("#emptyMessage");

// Array containing task objects
let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

// Save tasks in local storage
function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

// Display tasks on the webpage
function renderTasks() {

    taskList.textContent = "";

    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;

    totalCount.textContent = tasks.length;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.className =
            "flex items-center justify-between gap-3 p-4 rounded-lg border border-gray-200 hover:shadow-md hover:bg-blue-50 transition";

        const leftSide = document.createElement("div");

        leftSide.className = "flex items-center gap-3 min-w-0";

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.className = "w-5 h-5 accent-blue-600 cursor-pointer";

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const taskName = document.createElement("span");

        taskName.textContent = task.title;

        taskName.className = task.completed
            ? "text-gray-400 line-through break-all"
            : "text-gray-700 font-medium break-all";

        leftSide.append(checkbox, taskName);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className =
            "bg-red-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-red-600 transition shrink-0";

        deleteButton.addEventListener("click", () => {

            tasks = tasks.filter(item => item.id !== task.id);

            saveTasks();
            renderTasks();

        });

        li.append(leftSide, deleteButton);

        taskList.appendChild(li);

    });
}

// Add a new task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();

});

// Display saved tasks when the page opens
renderTasks();
