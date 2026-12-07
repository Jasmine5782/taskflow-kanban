# TaskFlow - Kanban Board

TaskFlow is a simple task management application built with HTML, CSS, and JavaScript. It allows users to create, manage, edit, and track tasks across three stages of completion.

## Features

- Add new tasks with priority levels.
- Move tasks between To Do, In Progress, and Done.
- Edit existing task titles.
- Delete tasks.
- Save tasks automatically using localStorage.
- Restore saved tasks after refreshing the page.
- Import five sample tasks from an external API.
- Display loading and error messages during API imports.
- Search tasks by title in real time.
- Display task counts for each column.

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
- `script.js` - Application functionality and task management.
- `README.md` - Project documentation.

## How to Run

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in your web browser.
4. Start adding and managing tasks.

An internet connection is required to import sample tasks from JSONPlaceholder.

## Data Storage

TaskFlow uses browser localStorage to save task information. Tasks remain available after refreshing the page, as long as the browser's site storage is not cleared.

## API

Sample tasks are imported from:

https://jsonplaceholder.typicode.com/todos?_limit=5

The imported tasks are assigned English titles and placed in the appropriate columns based on their completion status.

## Author

Jasmine Igwe

