// AddTask.js
// This component provides a form to add new tasks
// Demonstrates useState and context usage

import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

const AddTask = () => {
  const [title, setTitle] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ id: Date.now(), title, completed: false });
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex">
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Add new task"
        className="border p-2 rounded w-full mr-2"
      />
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Add</button>
    </form>
  );
};

export default AddTask;
