# My App 🚀

A simple React application that includes:

* ✅ ToDo App
* 📝 Notes App
* 🔀 React Router Navigation
* 💾 Local Storage Support

---

# 📂 Project Structure

```bash
src/
│
├── Index.jsx
├── ToDoApp.jsx
├── NotesApp.jsx
├── main.jsx
└── index.css
```

---

# ⚙️ Technologies Used

* React JS
* React Router DOM
* JavaScript (ES6)
* HTML5
* CSS3
* Local Storage API

---

# 📌 Features

## 📝 ToDo App

* Add tasks
* Delete tasks
* Save tasks in Local Storage
* Responsive UI

## 📒 Notes App

* Create notes
* Store notes locally
* Simple note management

## 🔀 Routing

Navigation between:

* Home Page
* ToDo App
* Notes App

using `react-router-dom`.

---

# 📄 Index.jsx

This file is the main router component of the application.

## Responsibilities

* Creates navigation menu
* Handles routing using `BrowserRouter`
* Displays header and footer
* Loads:

  * `ToDoApp`
  * `NotesApp`

## Important Concepts Used

```jsx
<BrowserRouter>
<Routes>
<Route>
<Link>
```

## Routes

| Route    | Component |
| -------- | --------- |
| /        | Home Page |
| /todoApp | ToDoApp   |
| /noteApp | NotesApp  |

---

# 📄 ToDoApp.jsx

This component manages all ToDo operations.

## React Hooks Used

### useState

Used for:

* storing input data
* storing todo list

```jsx
const [todoData, setTodoData] = useState("");
const [todoList, setTodoList] = useState([]);
```

### useEffect

Used to save data into localStorage whenever todo list changes.

```jsx
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todoList));
}, [todoList]);
```

---

# 🧠 Functional Analysis

## 1. Add Task

```jsx
const taskSubmit = () => {
```

### Process

* Checks empty input
* Creates new task object
* Adds task into array
* Clears input field

### Task Object

```jsx
{
  id: Date.now(),
  task: todoData
}
```

---

## 2. Delete Task

```jsx
const deleteTask = (id) => {
```

### Process

* Filters task list
* Removes selected task
* Updates state

---

## 3. Local Storage

### Save Data

```jsx
localStorage.setItem("todos", JSON.stringify(todoList));
```

### Load Data

```jsx
const saveData = localStorage.getItem("todos");
```

This ensures tasks remain after page refresh.

---

# 📄 NotesApp.jsx

The Notes App works similarly to the ToDo App.

## Responsibilities

* Add notes
* Store notes
* Delete notes
* Save notes in localStorage

---

# 📌 UI Design Analysis

## Header

Gradient header with application title.

```jsx
background: "linear-gradient(to right, #11998e, #38ef7d)"
```

---

## Navigation Bar

Uses React Router `Link` component.

```jsx
<Link to="/todoApp">ToDo App</Link>
```

---

## Footer

Simple footer section.

```jsx
© 2026 My App
```

---

# 💾 Local Storage Benefits

* No backend required
* Data persists after refresh
* Fast and simple
* Good for beginner React projects

---

# 🚀 Installation Guide

## 1. Create React App

```bash
npx create-react-app my-app
```

## 2. Install React Router

```bash
npm install react-router-dom
```

## 3. Start Project

```bash
npm start
```

---

# ▶️ Run Application

After starting the server:

```bash
http://localhost:3000
```

---

# 📷 Application Workflow

## Home Page

User opens application.

⬇️

## Navigation

User selects:

* ToDo App
* Notes App

⬇️

## Task/Note Management

* Add data
* Delete data
* Save automatically

---

# 🔥 Advantages of This Project

* Beginner Friendly
* Easy Routing Example
* Demonstrates React Hooks
* Demonstrates Local Storage
* Simple UI Design
* Component-Based Architecture

---

# 📚 Concepts Learned

From this project, you learn:

* React Components
* useState Hook
* useEffect Hook
* Event Handling
* Conditional Rendering
* List Rendering using map()
* React Router DOM
* Local Storage
* Component Structure

---

# 🛠 Future Improvements

Possible future features:

* Edit task
* Mark task as completed
* Dark mode
* Search feature
* Task categories
* Authentication
* Database integration

---

# 👨‍💻 Author

Developed using React JS.

---

# 📄 License

This project is free to use for learning purposes.
