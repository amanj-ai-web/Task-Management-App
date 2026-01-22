import React, { useState } from 'react';

const TaskItem = ({ task, onDelete, onToggle, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(task.id, editText);
      setIsEditing(false);
    }
  };

  return (
    <div className={`p-4 rounded-lg border-2 transition flex items-center gap-4 ${
      task.completed
        ? 'bg-gray-50 border-gray-200'
        : 'bg-teal-50 border-teal-200 hover:border-teal-400'
    }`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="w-6 h-6 cursor-pointer rounded accent-teal-600"
      />

      {/* Task Text */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full px-3 py-1 border border-teal-400 rounded focus:outline-none"
            autoFocus
          />
        ) : (
          <p className={`text-lg font-medium break-words ${
            task.completed
              ? 'line-through text-gray-400'
              : 'text-gray-800'
          }`}>
            {task.text}
          </p>
        )}
        <p className="text-xs text-gray-400 mt-1">{task.createdAt}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-shrink-0">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
              title="Save"
            >
              ✓
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 bg-gray-400 text-white rounded hover:bg-gray-500 transition"
              title="Cancel"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
              title="Edit"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
              title="Delete"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
