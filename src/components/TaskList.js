// TaskList.js
// This component displays the list of tasks and allows editing/deleting
// Uses useTasks hook from context for state management

// import React from 'react';
import { useTasks } from '../context/TaskContext';

const TaskList = () => {
  const { tasks, updateTask, deleteTask } = useTasks();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Task List</h2>
      <ul>
        {tasks.map(task => (
          <li key={task.id} className="flex justify-between items-center mb-2 p-2 border rounded">
            <span>{task.title}</span>
            <div>
              <button className="mr-2 text-blue-500" onClick={() => updateTask(task.id, { completed: !task.completed })}>
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button className="text-red-500" onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
