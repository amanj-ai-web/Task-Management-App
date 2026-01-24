import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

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
      <div className="flex flex-col sm:flex-row gap-3 items-center">
        {/* Input Field */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-5 py-3 border-2 border-teal-200 rounded-xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-300 placeholder-gray-400 text-gray-800 shadow-sm transition duration-300 ease-in-out"
        />

        {/* Add Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 duration-300"
        >
          <FontAwesomeIcon icon={faPlus} />
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
