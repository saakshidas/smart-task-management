// Dashboard.js
// This page shows analytics and summary of tasks
// Demonstrates useContext, hooks, and charts

// import React from 'react';
import { useTasks } from '../context/TaskContext';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const Dashboard = () => {
  const { tasks } = useTasks();
  const completed = tasks.filter(t => t.completed).length;
  const active = tasks.length - completed;

  const data = [
    { name: 'Completed', value: completed },
    { name: 'Active', value: active },
  ];

  const COLORS = ['#00C49F', '#FF8042'];

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Task Analytics</h2>
      <PieChart width={300} height={200}>
        <Pie
          data={data}
          cx={150}
          cy={100}
          innerRadius={40}
          outerRadius={80}
          fill="#8884d8"
          paddingAngle={5}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
      <div className="mt-4">
        <p>Total Tasks: {tasks.length}</p>
        <p>Completed: {completed}</p>
        <p>Active: {active}</p>
      </div>
    </div>
  );
};

export default Dashboard;
