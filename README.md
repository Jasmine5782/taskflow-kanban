# TaskFlow - Kanban Board

TaskFlow is a task management application built with HTML, CSS, and JavaScript. It helps users organise tasks and track their progress across three stages: To Do, In Progress, and Done.

## Features

- Add tasks with titles and priority levels.
- Move tasks between the three board columns.
- Edit existing task titles.
- Delete individual tasks.
- Clear the entire board with a confirmation message.
- Filter tasks by High, Medium, or Low priority.
- Search tasks by title in real time.
- Combine title search and priority filtering.
- Save tasks automatically using browser localStorage.
- Restore saved tasks after refreshing the page.
- Import five sample tasks from an external API.
- Display loading messages during API imports.
- Handle API errors with friendly messages.
- Display task counts for each board column.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser localStorage
- Fetch API
- JSONPlaceholder API

## Project Structure

- `index.html` - Application structure.
- `styles.css` - Application styling.
- `script.js` - Task management and application functionality.
- `README.md` - Project documentation.

## How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in your web browser.
4. Start adding and managing tasks.

An internet connection is required to import sample tasks from JSONPlaceholder.

## API

TaskFlow imports sample tasks from:

https://jsonplaceholder.typicode.com/todos?_limit=5

Imported tasks are assigned English titles and placed in the appropriate columns based on their completion status.

## Data Storage

TaskFlow uses browser localStorage to save tasks. Changes are retained after refreshing the page, provided the browser's site storage is not cleared.

## Author

Jasmine Igwe

