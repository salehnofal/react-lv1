import { useState } from 'react';
import Section from '../components/Section.jsx';

export default function Challenge09TodoList() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);

  function addTask(event) {
    event.preventDefault();
    const text = taskText.trim();
    if (!text) return;

    setTasks((currentTasks) => [...currentTasks, { id: Date.now(), text, completed: false }]);
    setTaskText('');
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  return (
    <Section title=" Todo List" description="what do you want to do today ">
      <form onSubmit={addTask} className="form-row">
        <input value={taskText} onChange={(event) => setTaskText(event.target.value)} placeholder="New task" />
        <button type="submit">Add Task</button>
      </form>

      <div className="list">
        {tasks.map((task) => (
          <div className="list-item" key={task.id}>
            <span className={task.completed ? 'completed' : ''}>{task.text}</span>
            <div className="button-row">
              <button onClick={() => toggleTask(task.id)}>{task.completed ? 'Undo' : 'Complete'}</button>
              <button className="danger-button" onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {!tasks.length && <p className="muted">No tasks yet.</p>}
    </Section>
  );
}
