
// 1. Load saved tasks or use sample tasks
function loadTasks() {
    try {
        const savedTasks = localStorage.getItem("tasks");

        if (savedTasks !== null) {
            const parsedTasks = JSON.parse(savedTasks);

            if (Array.isArray(parsedTasks)) {
                return parsedTasks;
            }
        }
    } catch (error) {
        console.error("Error loading tasks:", error);
    }

    return [
        { id: 1, title: "Build Login Page", priority: "high", status: "todo" },
        { id: 2, title: "Create WireFrames", priority: "low", status: "todo" },
        { id: 3, title: "Design DashBoard", priority: "medium", status: "doing" },
        { id: 4, title: "Database Setup", priority: "high", status: "doing" },
        { id: 5, title: "Project Research", priority: "low", status: "done" },
        { id: 6, title: "Plan Features", priority: "medium", status: "done" }
    ];
}


// 2. Store loaded tasks
const tasks = loadTasks();


// 3. Save tasks to localStorage
function saveTasks() {
    try {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        return true;
    } catch (error) {
        console.error("Error saving tasks:", error);
        return false;
    }
}


// Save default tasks if storage is empty
if (localStorage.getItem("tasks") === null) {
    saveTasks();
}


// 4. Store column order
const statuses = ["todo", "doing", "done"];


// 5. Get search input
const searchInput = document.getElementById("search-input");


// 6. Render function
function render() {
    const todoList = document.getElementById("todo-list");
    const doingList = document.getElementById("doing-list");
    const doneList = document.getElementById("done-list");

    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";

    const searchText = searchInput.value.trim().toLowerCase();

    const visibleTasks = tasks.filter(function(task) {
        return task.title.toLowerCase().includes(searchText);
    });

    visibleTasks.forEach(function(task) {
        const card = document.createElement("article");
        card.classList.add("task-card");

        const title = document.createElement("h3");
        title.textContent = task.title;

        const priority = document.createElement("span");
        priority.classList.add(`priority-${task.priority}`);
        priority.textContent = task.priority;

        const actions = document.createElement("div");
        actions.classList.add("task-actions");

        // Move Left button
        const leftButton = document.createElement("button");
        leftButton.type = "button";
        leftButton.textContent = "← Back";
        leftButton.classList.add("move-btn");
        leftButton.dataset.action = "left";
        leftButton.dataset.id = task.id;
        leftButton.disabled = task.status === "todo";

        // Move Right button
        const rightButton = document.createElement("button");
        rightButton.type = "button";
        rightButton.textContent = "Next →";
        rightButton.classList.add("move-btn");
        rightButton.dataset.action = "right";
        rightButton.dataset.id = task.id;
        rightButton.disabled = task.status === "done";

        // Edit button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");
        editButton.dataset.action = "edit";
        editButton.dataset.id = task.id;

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;

        // Add buttons to actions
        actions.appendChild(leftButton);
        actions.appendChild(rightButton);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        card.appendChild(title);
        card.appendChild(priority);
        card.appendChild(actions);

        if (task.status === "todo") {
            todoList.appendChild(card);
        } else if (task.status === "doing") {
            doingList.appendChild(card);
        } else if (task.status === "done") {
            doneList.appendChild(card);
        }
    });

    // Update visible task counts
    document.getElementById("todo-count").textContent =
        visibleTasks.filter(task => task.status === "todo").length;

    document.getElementById("doing-count").textContent =
        visibleTasks.filter(task => task.status === "doing").length;

    document.getElementById("done-count").textContent =
        visibleTasks.filter(task => task.status === "done").length;
}


// 7. Display tasks when page loads
render();


// 8. Handle form submission
const taskForm = document.getElementById("task-form");

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const titleInput = document.getElementById("task-title");
    const priorityInput = document.getElementById("priority");

    const title = titleInput.value.trim();
    const priority = priorityInput.value;

    if (title === "") {
        alert("Please enter a task title.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        priority: priority,
        status: "todo"
    };

    tasks.push(newTask);
    saveTasks();
    render();

    taskForm.reset();
});


// 9. Event delegation for task buttons
const board = document.getElementById("board");

board.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button || !board.contains(button)) {
        return;
    }

    const taskId = Number(button.dataset.id);
    const action = button.dataset.action;

    const task = tasks.find(function(item) {
        return item.id === taskId;
    });

    if (!task) {
        return;
    }

    // Edit task title
    if (action === "edit") {
        const newTitle = prompt("Enter the new task title:", task.title);

        if (newTitle === null) {
            return;
        }

        const trimmedTitle = newTitle.trim();

        if (trimmedTitle === "") {
            alert("Task title cannot be empty.");
            return;
        }

        task.title = trimmedTitle;

        saveTasks();
        render();
    }

    // Delete task
    else if (action === "delete") {
        const confirmed = confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmed) {
            const taskIndex = tasks.findIndex(function(item) {
                return item.id === taskId;
            });

            tasks.splice(taskIndex, 1);

            saveTasks();
            render();
        }
    }

    // Move task
    else if (action === "left" || action === "right") {
        const currentIndex = statuses.indexOf(task.status);

        if (action === "left" && currentIndex > 0) {
            task.status = statuses[currentIndex - 1];
        } else if (
            action === "right" &&
            currentIndex < statuses.length - 1
        ) {
            task.status = statuses[currentIndex + 1];
        }

        saveTasks();
        render();
    }
});


// 10. Live search
searchInput.addEventListener("input", function() {
    render();
});


// 11. Import sample tasks from API
const importButton = document.getElementById("import-btn");
const importMessage = document.getElementById("import-message");

importButton.addEventListener("click", async function() {
    importButton.disabled = true;
    importButton.textContent = "Importing...";
    importMessage.textContent = "";
    importMessage.className = "";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        if (!response.ok) {
            throw new Error("The server could not provide the tasks.");
        }

        const apiTasks = await response.json();

        if (!Array.isArray(apiTasks) || apiTasks.length === 0) {
            throw new Error("No sample tasks were returned.");
        }

        // English titles for the imported tasks
        const englishTitles = [
            "Prepare Project Requirements",
            "Create Website Homepage",
            "Design User Interface",
            "Write Project Documentation",
            "Test Application Features"
        ];

        // Convert API data into TaskFlow task objects
        const importedTasks = apiTasks.map(function(item, index) {
            return {
                id: Date.now() + index,
                title: englishTitles[index] || `Complete Sample Task ${index + 1}`,
                priority: "medium",
                status: item.completed ? "done" : "todo"
            };
        });

        tasks.push(...importedTasks);

        saveTasks();
        render();

        importMessage.textContent =
            `${importedTasks.length} English sample tasks imported successfully!`;

        importMessage.className = "success-message";

    } catch (error) {
        console.error("Import error:", error);

        importMessage.textContent =
            "Unable to import sample tasks. Please check your internet connection and try again.";

        importMessage.className = "error-message";

    } finally {
        importButton.disabled = false;
        importButton.textContent = "Import Sample Tasks";
    }
});
