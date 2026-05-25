"use client";
import { useState, useEffect } from 'react';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
useEffect(() => {
  fetch('/api/todos')
    .then(res => res.json())
    .then(data => {
      console.log("API RESPONSE:", data);

      if (Array.isArray(data)) {
        setTodos(data);
      } else {
        console.error("API ERROR:", data.error);
        setTodos([]); // fallback
      }

      setLoading(false);
    });
}, []);

  // Add a new todo
  const addTodo = async () => {
    if (!inputText.trim()) return; // don't add empty todos

    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: inputText }),
    });
    const newTodo = await res.json();
    setTodos([...todos, newTodo]); // add to local state
    setInputText(''); // clear the input
  };

  // Toggle a todo's done status
const toggleTodo = async (id, currentDone) => {
  console.log("PATCH ID:", id);

  const res = await fetch(`/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done: !currentDone }),
  });

  const data = await res.json();

  if (!res.ok) {
    console.error("PATCH ERROR:", data);
    return;
  }

  setTodos(todos.map(t =>
    t._id === data._id ? data : t
  ));
};

 const deleteTodo = async (id) => {
  console.log("Deleting ID:", id);

  const res = await fetch(`/api/todos/${id}`, { method: 'DELETE' });

  if (!res.ok) {
    const error = await res.json();
    console.error("DELETE ERROR:", error);
    return;
  }

  setTodos(todos.filter(t => t._id !== id));
};

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', padding: 20 }}>
      <h1>My Todo App</h1>

      {/* Input area */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="What needs to be done?"
          style={{ flex: 1, padding: 8, fontSize: 16 }}
        />
        <button onClick={addTodo} style={{ padding: '8px 16px' }}>
          Add
        </button>
      </div>

      {/* Todo list */}
      {todos.length === 0 ? (
        <p style={{ color: '#888' }}>No todos yet! Add one above.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {todos.map(todo => (
            <li key={todo._id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 0',
              borderBottom: '1px solid #eee'
            }}>
              {/* Checkbox to mark done */}
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo._id, todo.done)}
              />
              {/* Todo text — strikethrough if done */}
              <span style={{
                flex: 1,
                textDecoration: todo.done ? 'line-through' : 'none',
                color: todo.done ? '#aaa' : 'inherit'
              }}>
                {todo.text}
              </span>
              {/* Delete button */}
              <button
                onClick={() => deleteTodo(todo._id)}
                style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', fontSize: 18 }}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Stats */}
      <p style={{ color: '#666', fontSize: 14, marginTop: 16 }}>
        {todos.filter(t => !t.done).length} remaining / {todos.length} total
      </p>
    </div>
  );
}