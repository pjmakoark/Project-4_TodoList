const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskCategory = document.getElementById("taskCategory");
const taskPriority = document.getElementById("taskPriority");
const taskDueDate = document.getElementById("taskDueDate");
const filterCategory = document.getElementById("filterCategory");

const incompleteList = document.getElementById("incompleteList");
const completedList = document.getElementById("completedList");

let tasks = [];

taskForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const task = {
        id: Date.now(),
        text: taskInput.value,
        category: taskCategory.value,
        priority: taskPriority.value,
        dueDate: taskDueDate.value,
        completed: false
    };

    tasks.push(task);
    taskForm.reset();
    renderTasks();
});

filterCategory.addEventListener("change", renderTasks);

function renderTasks() {
    incompleteList.innerHTML = "";
    completedList.innerHTML = "";

    const selectedCategory = filterCategory.value;

    tasks.forEach(task => {
        if (selectedCategory !== "All" && task.category !== selectedCategory) {
            return;
        }

        const li = document.createElement("li");

        const priorityClass =
            task.priority === "High"
                ? "priority-high"
                : task.priority === "Medium"
                ? "priority-medium"
                : "priority-low";

        li.innerHTML = `
            <span>
                ${task.text}
                <span class="${priorityClass}">[${task.priority}]</span>
                (${task.category} - Due: ${task.dueDate})
            </span>
        `;


        const iconBox = document.createElement("div");
        iconBox.className = "task-icons";

        const completeIcon = document.createElement("img");
        if (task.completed) {
            completeIcon.src = "assets/restore.png";
            completeIcon.title = "Restore Task";
        } else {
            completeIcon.src = "assets/check.png";
            completeIcon.title = "Mark Complete";
        }
        

        completeIcon.addEventListener("click", () => {
            task.completed = !task.completed;
            renderTasks();
        });

        const deleteIcon = document.createElement("img");
        deleteIcon.src = "assets/delete.png";
        deleteIcon.title = "Delete Task";

        deleteIcon.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            renderTasks();
        });

        iconBox.appendChild(completeIcon);
        iconBox.appendChild(deleteIcon);
        li.appendChild(iconBox);

        if (task.completed) {
            completedList.appendChild(li);
        } else {
            incompleteList.appendChild(li);
        }
    });
}