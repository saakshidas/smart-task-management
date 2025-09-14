// TaskPage.js
// Main page for managing tasks
// Demonstrates composition, hooks, and context usage

// import React from 'react';
import AddTask from '../components/AddTask';
import TaskList from '../components/TaskList';
import { useTasks } from '../context/TaskContext';
import { useTaskFilter } from '../hooks/useTaskFilter';

const TaskPage = () => {
  const { tasks } = useTasks();
  const { filteredTasks, setFilter, filter } = useTaskFilter(tasks);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Smart Task Manager</h1>
      <AddTask />
      <div className="mb-4">
        <button className={`mr-2 ${filter === 'all' ? 'font-bold' : ''}`} onClick={() => setFilter('all')}>All</button>
        <button className={`mr-2 ${filter === 'active' ? 'font-bold' : ''}`} onClick={() => setFilter('active')}>Active</button>
        <button className={`${filter === 'completed' ? 'font-bold' : ''}`} onClick={() => setFilter('completed')}>Completed</button>
      </div>
      {/* Pass filtered tasks to TaskList */}
      <TaskList tasks={filteredTasks} />
    </div>
  );
};

export default TaskPage;
