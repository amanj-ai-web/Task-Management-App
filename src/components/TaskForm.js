import React, { useState } from 'react';

const TaskForm = ({ onAddTask }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAddTask(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-2 flex-col sm:flex-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-3 border-2 border-teal-200 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />
        <button
          type="submit"
          className="px-8 py-3 bg-teal-600 text-white rounded-lg font-semibold hover:shadow-lg hover:bg-teal-700 transition"
        >
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
