// TaskContext.js
// This file uses React Context API to provide global state for tasks
// It also integrates RxJS for reactive state management

import { createContext, useContext, useState, useEffect } from 'react';
import { BehaviorSubject } from 'rxjs';

// Create a BehaviorSubject to hold tasks reactively
const tasks$ = new BehaviorSubject([]);

// Create Context
const TaskContext = createContext();

// Provider component
export const TaskProvider = ({ children }) => {
  // Local state for tasks
  const [tasks, setTasks] = useState([]);

  // Subscribe to RxJS tasks$ stream
  useEffect(() => {
    const subscription = tasks$.subscribe(setTasks);
    return () => subscription.unsubscribe();
  }, []);

  // Add a new task
  const addTask = (task) => {
    tasks$.next([...tasks$.getValue(), task]);
  };

  // Update a task
  const updateTask = (id, updatedTask) => {
    tasks$.next(tasks$.getValue().map(t => t.id === id ? { ...t, ...updatedTask } : t));
  };

  // Delete a task
  const deleteTask = (id) => {
    tasks$.next(tasks$.getValue().filter(t => t.id !== id));
  };

  // Context value
  const value = { tasks, addTask, updateTask, deleteTask };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

// Custom hook to use TaskContext
export const useTasks = () => useContext(TaskContext);
