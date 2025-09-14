import './App.css';
// Import TaskProvider from context
import { TaskProvider } from './context/TaskContext';
// Import React Router components
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// Import pages
import TaskPage from './pages/TaskPage';
import Dashboard from './pages/Dashboard';

function App() {
  // Wrap app in TaskProvider for global state
  // Use Router for navigation between pages
  return (
    <TaskProvider>
      <Router>
        <nav className="bg-gray-100 p-4 flex justify-between">
          <div>
            <Link to="/" className="mr-4">Tasks</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<TaskPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </TaskProvider>
  );
}

export default App;
