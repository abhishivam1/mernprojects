import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // Optional: Add standard styles here

const API_URL = 'http://localhost:5000/api/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  // Fetch all tasks on component load
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API_URL);
    setTodos(res.data);
  };

  // Add a task
  const addTodo = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const res = await axios.post(API_URL, { title: input });
    setTodos([res.data, ...todos]);
    setInput('');
  };

  // Toggle complete state
  const toggleComplete = async (id) => {
    const res = await axios.put(`${API_URL}/${id}`);
    setTodos(todos.map(todo => todo._id === id ? res.data : todo));
  };

  // Delete a task
  const deleteTodo = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setTodos(todos.filter(todo => todo._id !== id));
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', textAlign: 'center', fontFamily: 'Arial' }}>
      <h2>MERN To-Do List</h2>
      
      {/* Input Form */}
      <form onSubmit={addTodo}>
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Add a new task..." 
          style={{ padding: '10px', width: '70%', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '10px 20px' }}>Add</button>
      </form>

      {/* Task List */}
      <ul style={{ listStyleType: 'none', padding: 0, marginTop: '20px' }}>
        {todos.map(todo => (
          <li key={todo._id} style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            padding: '10px', 
            borderBottom: '1px solid #ccc',
            alignItems: 'center'
          }}>
            <span 
              onClick={() => toggleComplete(todo._id)}
              style={{ 
                textDecoration: todo.completed ? 'line-through' : 'none', 
                cursor: 'pointer',
                textAlign: 'left',
                flex: 1
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => deleteTodo(todo._id)} style={{ color: 'red', cursor: 'pointer' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
