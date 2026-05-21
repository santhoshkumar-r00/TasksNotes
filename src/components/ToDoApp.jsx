import { useEffect, useState } from "react";

function ToDoApp() {
  const [todoData, setTodoData] = useState("");
  const [todoList, setTodoList] = useState(() => {
    const saveData = localStorage.getItem("todos");
    return saveData ? JSON.parse(saveData) : [];
  });

  const todoDataHandle = (e) => {
    setTodoData(e.target.value);
  };

  const taskSubmit = () => {
    if (todoData.trim() !== "") {
      const newTask = {
        id: Date.now(),
        task: todoData,
      };
      setTodoList([...todoList, newTask]);
      setTodoData("");
    } else {
      alert("Please enter task!...");
    }
  };

  const deleteTask = (id) => {
    const updateList = todoList.filter((task) => task.id !== id);
    setTodoList(updateList);
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);
  return (
    <div>
      <div className="container">
        <div className="container-body">
          <div className="mb-3" id="todo-body">
            <input
              type="text"
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="Title..."
              name="title"
              value={todoData}
              onChange={todoDataHandle}
            />
            <button onClick={taskSubmit}>ADD</button>
          </div>
        </div>
      </div>
      <div className="todo-container">
        <ul>
          {todoList.map((task) => (
            <li key={task.id}>
              {task.task}{" "}
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ToDoApp;
