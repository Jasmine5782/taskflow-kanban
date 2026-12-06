
// 1. Store the tasks
const tasks = [
    {
        id: 1,
        title: "Build Login Page",
        priority: "high",
        status: "todo"
    },
    {
        id: 2,
        title: "Create WireFrames",
        priority: "low",
        status: "todo"
    },
    {
        id: 3,
        title: "Design DashBoard",
        priority: "medium",
        status: "doing"
    },
    {
        id: 4,
        title: "Database Setup",
        priority: "high",
        status: "doing"
    },
    {
        id: 5,
        title: "Project Research",
        priority: "low",
        status: "done"
    },
    {
        id: 6,
        title: "Plan Features",
        priority: "medium",
        status: "done"
    }
];


// 2. Store the order of the columns
const statuses = ["todo", "doing", "done"];


// 3. Render function
function render() {
    const todoList = document.getElementById("todo-list");
    const doingList = document.getElementById("doing-list");
    const doneList = document.getElementById("done-list");

    // Clear existing cards
    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";

    // Display each task
    tasks.forEach(function(task) {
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
        leftButton.title = "Move left";

        // Move Right button
        const rightButton = document.createElement("button");
        rightButton.type = "button";
        rightButton.textContent = "Next →";
        rightButton.classList.add("move-btn");
        rightButton.dataset.action = "right";
        rightButton.dataset.id = task.id;
        rightButton.title = "Move right";

        // Disable movement beyond the first and last columns
        leftButton.disabled = task.status === "todo";
        rightButton.disabled = task.status === "done";

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = task.id;
        deleteButton.title = "Delete task";

        // Add buttons to the actions container
        actions.appendChild(leftButton);
        actions.appendChild(rightButton);
        actions.appendChild(deleteButton);

        // Add everything to the card
        card.appendChild(title);
        card.appendChild(priority);
        card.appendChild(actions);

        // Place the card in the correct column
        if (task.status === "todo") {
            todoList.appendChild(card);
        }
        else if (task.status === "doing") {
            doingList.appendChild(card);
        }
        else if (task.status === "done") {
            doneList.appendChild(card);
        }
    });

    // Update column counts
    document.getElementById("todo-count").textContent =
        tasks.filter(task => task.status === "todo").length;

    document.getElementById("doing-count").textContent =
        tasks.filter(task => task.status === "doing").length;

    document.getElementById("done-count").textContent =
        tasks.filter(task => task.status === "done").length;
}


// 4. Display tasks when the page loads
render();


// 5. Handle form submission
const taskForm = document.getElementById("task-form");

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const titleInput = document.getElementById("task-title");
    const priorityInput = document.getElementById("priority");

    const title = titleInput.value.trim();
    const priority = priorityInput.value;

    // Reject empty titles
    if (title === "") {
        alert("Please enter a task title.");
        return;
    }

    // Create a new task
    const newTask = {
        id: Date.now(),
        title: title,
        priority: priority,
        status: "todo"
    };

    // Add task to the array
    tasks.push(newTask);

    // Refresh the board
    render();

    // Clear the form
    taskForm.reset();
});


// 6. Event delegation for task buttons
const board = document.getElementById("board");

board.addEventListener("click", function(event) {

    // Check which button was clicked
    const button = event.target.closest("button");

    if (!button || !board.contains(button)) {
        return;
    }

    // Get the task ID and button action
    const taskId = Number(button.dataset.id);
    const action = button.dataset.action;

    // Find the selected task
    const task = tasks.find(function(item) {
        return item.id === taskId;
    });

    if (!task) {
        return;
    }

    // Delete task
    if (action === "delete") {
        const confirmed = confirm("Are you sure you want to delete this task?");

        if (confirmed) {
            const taskIndex = tasks.findIndex(function(item) {
                return item.id === taskId;
            });

            tasks.splice(taskIndex, 1);
            render();
        }
    }

    // Move task left or right
    else if (action === "left" || action === "right") {

        const currentIndex = statuses.indexOf(task.status);

        if (action === "left" && currentIndex > 0) {
            task.status = statuses[currentIndex - 1];
        }

        else if (action === "right" && currentIndex < statuses.length - 1) {
            task.status = statuses[currentIndex + 1];
        }

        // Refresh the board
        render();
    }
});
