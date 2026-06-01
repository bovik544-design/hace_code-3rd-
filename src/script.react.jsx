import React, { useState, useEffect } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  // Load tasks from storage
  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Save tasks
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Load ad script
  useEffect(() => {
    // Add Google AdSense script
    const script = document.createElement('script');
    script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const addTask = () => {
    if (taskText.trim()) {
      setTasks([...tasks, { id: Date.now(), text: taskText, completed: false }]);
      setTaskText('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Initialize ads after render
  useEffect(() => {
    try {
      // @ts-ignore
      if (window.adsbygoogle) {
        // @ts-ignore
        window.adsbygoogle.push({});
      }
    } catch (e) {
      console.log('Ad error:', e);
    }
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: darkMode ? '#1a1a2e' : '#f0f2f5',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1 style={{ color: darkMode ? '#eee' : '#333' }}>✅ My Tasks</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: darkMode ? '#eee' : '#333',
              color: darkMode ? '#333' : '#eee',
              border: 'none',
              borderRadius: '30px',
              padding: '10px 20px',
              cursor: 'pointer'
            }}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* AD BANNER - Top */}
        <div style={{
          background: darkMode ? '#2a2a3e' : '#fff',
          borderRadius: '12px',
          padding: '10px',
          marginBottom: '20px',
          textAlign: 'center',
          minHeight: '90px'
        }}>
          <ins className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
            data-ad-slot="XXXXXXXXXX"
            data-ad-format="auto"
            data-full-width-responsive="true"></ins>
          <small style={{ color: darkMode ? '#888' : '#999' }}>Advertisement</small>
        </div>

        {/* Add Task Input */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            placeholder="Write a task..."
            style={{
              flex: 1,
              padding: '15px',
              fontSize: '1rem',
              border: 'none',
              borderRadius: '12px',
              background: darkMode ? '#2a2a3e' : 'white',
              color: darkMode ? '#eee' : '#333',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          />
          <button
            onClick={addTask}
            style={{
              padding: '15px 25px',
              background: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Add ➕
          </button>
        </div>

        {/* Task List */}
        <div style={{
          background: darkMode ? '#2a2a3e' : 'white',
          borderRadius: '16px',
          padding: '5px 0',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          {tasks.length === 0 ? (
            <p style={{ textAlign: 'center', color: darkMode ? '#888' : '#999', padding: '40px' }}>
              ✨ No tasks yet. Add one above!
            </p>
          ) : (
            tasks.map(task => (
              <div key={task.id} style={{
                display: 'flex',
                alignItems: 'center',
                padding: '15px 20px',
                borderBottom: darkMode ? '1px solid #3a3a4e' : '1px solid #eee'
              }}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  style={{ width: '24px', height: '24px', marginRight: '15px', cursor: 'pointer' }}
                />
                <span style={{
                  flex: 1,
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: darkMode ? (task.completed ? '#888' : '#eee') : (task.completed ? '#aaa' : '#333'),
                  fontSize: '1.1rem'
                }}>
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  style={{
                    background: '#ff4757',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    cursor: 'pointer'
                  }}
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Stats */}
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <p style={{ color: darkMode ? '#666' : '#999', fontSize: '0.9rem' }}>
            {tasks.filter(t => !t.completed).length} tasks left • {tasks.filter(t => t.completed).length} done
          </p>
        </div>

        {/* AD BANNER - Bottom */}
        <div style={{
          background: darkMode ? '#2a2a3e' : '#fff',
          borderRadius: '12px',
          padding: '10px',
          marginTop: '20px',
          textAlign: 'center',
          minHeight: '90px'
        }}>
          <ins className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
            data-ad-slot="XXXXXXXXXX"
            data-ad-format="auto"
            data-full-width-responsive="true"></ins>
          <small style={{ color: darkMode ? '#888' : '#999' }}>Advertisement</small>
        </div>
      </div>
    </div>
  );
}