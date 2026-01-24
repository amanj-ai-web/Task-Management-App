import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) setTasks(JSON.parse(savedTasks));
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const deleteTask = (id) => setTasks(tasks.filter(task => task.id !== id));

  const updateTask = (id, updatedText) =>
    setTasks(tasks.map(task => (task.id === id ? { ...task, text: updatedText } : task)));

  const toggleTask = (id) =>
    setTasks(tasks.map(task => (task.id === id ? { ...task, completed: !task.completed } : task)));

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* App Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 border-t-4 border-teal-500 animate-slide-in-up">
          {/* Header */}
          <h1 className="text-4xl sm:text-5xl font-bold text-center text-teal-700 mb-2">
            My Tasks
          </h1>
          <p className="text-center text-gray-500 mb-8 sm:text-lg">
            Organize your work and boost productivity
          </p>

          {/* Task Form */}
          <TaskForm onAddTask={addTask} />

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
            <div className="bg-teal-50 rounded-xl p-4 text-center border-l-4 border-teal-500 shadow-sm hover:shadow-md transition">
              <p className="text-3xl font-bold text-teal-600">{tasks.length}</p>
              <p className="text-gray-600">Total Tasks</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center border-l-4 border-green-500 shadow-sm hover:shadow-md transition">
              <p className="text-3xl font-bold text-green-600">{completedCount}</p>
              <p className="text-gray-600">Completed</p>
            </div>
            <div className="bg-cyan-50 rounded-xl p-4 text-center border-l-4 border-cyan-500 shadow-sm hover:shadow-md transition">
              <p className="text-3xl font-bold text-cyan-600">{activeCount}</p>
              <p className="text-gray-600">Active</p>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-4 mb-8 justify-center flex-wrap">
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-lg font-semibold transition text-sm sm:text-base ${
                  filter === f
                    ? 'bg-teal-600 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* Task List / Empty State */}
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl sm:text-2xl text-gray-500">
                {filter === 'all' && 'No tasks yet. Create one to get started!'}
                {filter === 'active' && 'All tasks completed! Great job!'}
                {filter === 'completed' && 'No completed tasks yet.'}
              </p>
            </div>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onDeleteTask={deleteTask}
              onToggleTask={toggleTask}
              onUpdateTask={updateTask}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
