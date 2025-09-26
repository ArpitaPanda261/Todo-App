import React from 'react'
import './App.css';
import ToDoApp from './ToDoApp';

export const App = () => {
  return (
    <div className='app'>
      <header className='App'>
        <h1> To-Do List App</h1>
        <ToDoApp />
      </header>
    </div>
  )
}

export default App;