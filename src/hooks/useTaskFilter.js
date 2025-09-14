// useTaskFilter.js
// Custom hook to filter tasks by completion status
// Demonstrates custom hooks and RxJS usage

import { useEffect, useState } from 'react';
import { BehaviorSubject } from 'rxjs';

const filter$ = new BehaviorSubject('all');

export const useTaskFilter = (tasks) => {
  const [filter, setFilter] = useState('all');
  const [filteredTasks, setFilteredTasks] = useState(tasks);

  useEffect(() => {
    const subscription = filter$.subscribe(setFilter);
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (filter === 'completed') {
      setFilteredTasks(tasks.filter(t => t.completed));
    } else if (filter === 'active') {
      setFilteredTasks(tasks.filter(t => !t.completed));
    } else {
      setFilteredTasks(tasks);
    }
  }, [tasks, filter]);

  return { filteredTasks, setFilter: (f) => filter$.next(f), filter };
};
