# TaskFlow – Smart Task Manager

A simple, responsive task management web app built with **HTML5**, **CSS3**, and **vanilla JavaScript**.

## Features

- Add a new task with a category
- Mark tasks as **Done** or **Undo** back to **Pending**
- Delete tasks
- Filter tasks: **All**, **Completed**, and **Pending**
- Live summary counters for **Total**, **Completed**, and **Pending** tasks
- Responsive layout for both desktop and mobile screens
- Smooth hover transitions and task entry animation

## Folder Structure

```text
TaskFlow/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## How to Run

Open `index.html` in any web browser (or use the **Live Server** extension in VS Code).

## Concepts Practiced

| Topic | Where It Is Used |
| --- | --- |
| Semantic HTML5 | `header`, `nav`, `main`, `section`, `article`, `footer` |
| Flexbox | Navbar, form row, filter buttons, task cards |
| CSS Grid | Summary cards dashboard & task list spacing |
| Transitions & Animations | Hover states and `@keyframes fadeSlideIn` |
| JS Arrays & Objects | `tasks` array storing task objects |
| Loops & Conditions | Counting tasks, filtering, and rendering cards |
| DOM & Events | `createElement`, `submit`, `click`, and `classList` |
