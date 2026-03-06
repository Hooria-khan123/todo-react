import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredTodos = todos.filter((item) => {
    if (filter === "completed") return item.complete;
    if (filter === "pending") return !item.complete;
    return true;
  });

  const addTodo = () => {
    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      name: text,
      complete: false,
    };
    setTodos([...todos, newTodo]);
    setText("");
  };

  // completetog
  const completeToggle = (id) => {
    const newList = todos.map((item) => {
      if (item.id === id) {
        return { ...item, complete: !item.complete };
      }
      return item;
    });

    setTodos(newList);
  };

  const editTodo = (id, name) => {
    setEditId(id);
    setText(name);
  };

  // update
  const updateTodo = () => {
    const updatedTodo = todos.map((item) => {
      if (item.id === editId) {
        return { ...item, name: text };
      }
      return item;
    });

    setTodos(updatedTodo);
    setEditId(null);
    setText("");
  };

  //delete btn
  const deleteTodo = (id) => {
    const deletedTodo = todos.filter((item) => item.id !== id);
    setTodos(deletedTodo);
  };

  // clear button
  const clearBtn = () => {
    if (window.confirm("Are you sure you want to delete ALL todos?"))
      setTodos([]);
  };

  return (
    <div className="container">
      <h2>Todo App 🚀</h2>

      <p className="counter">
        Total: {todos.length} | Complete:{" "}
        {todos.filter((todo) => todo.complete).length} | pending:{" "}
        {todos.filter((todo) => !todo.complete).length}
      </p>

      <div className="inputBox">
        <input
          type="text"
          placeholder="Add a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {editId ? (
          <button className="editMainBtn" onClick={updateTodo}>
            Update
          </button>
        ) : (
          <button className="addBtn" onClick={addTodo}>
            Add
          </button>
        )}
      </div>

      {/* filters button */}
      
      
           <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <ul>
        {filteredTodos.map((item) => (
          <li key={item.id} className="todoItem">
            <span
              onClick={() => completeToggle(item.id)}
              className={item.complete ? "complete" : ""}
            >
              {item.name}
            </span>

            <div className="btnBox">
              <button
                className="editBtn"
                onClick={() => editTodo(item.id, item.name)}
              >
                Edit
              </button>
              <button className="deleteBtn" onClick={() => deleteTodo(item.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button className="clearBtn" onClick={clearBtn}>
        Clear
      </button>
    </div>
  );
};

export default App;