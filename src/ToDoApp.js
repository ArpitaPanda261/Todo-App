import React, { useState } from "react";
import ToDoForm from "./ToDoForm";
import './todo.css';

const ToDoApp = () => {
  const initialItems = [
    { id: 1, text: "Learn React" },
    { id: 2, text: "Build a ToDo App" },
    { id: 3, text: "Profit!" },
  ];

  const [items, setItems] = useState(initialItems);

  const addItem = (newText) => {
    if (newText.trim()) {
      const newItem = { id: Date.now(), text: newText };
      setItems([...items, newItem]);
    }
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="todo-container">
      <ul>
        {items.map((item) => (
          <li key={item.id} className="todo-item">
            {item.text}
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <ToDoForm addItem={addItem} />
    </div>
  );
};

export default ToDoApp;
