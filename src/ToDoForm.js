import React, {useState} from 'react'

const ToDoForm = ({ addItem }) => {
  const [newText, setNewText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem(newText);
    setNewText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={newText}
        onChange={(e) => setNewText(e.target.value)}
        placeholder="Add a new task"
      />
      <button type="submit" className='add-btn'>Add</button>
    </form>
  );
};

export default ToDoForm;