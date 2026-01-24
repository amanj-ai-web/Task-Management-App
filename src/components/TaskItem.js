import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash, faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';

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
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 border rounded-lg transition shadow hover:shadow-lg ${
        task.completed
          ? 'bg-gray-50 border-gray-200'
          : 'bg-teal-50 border-teal-200 hover:border-teal-400'
      }`}
    >
      {/* Left section: Checkbox + Task */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-6 h-6 sm:w-7 sm:h-7 cursor-pointer rounded accent-teal-600"
        />

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full px-3 py-2 border border-teal-400 rounded focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-800"
              autoFocus
            />
          ) : (
            <p
              className={`text-lg sm:text-xl font-medium break-words ${
                task.completed ? 'line-through text-gray-400' : 'text-gray-800'
              }`}
            >
              {task.text}
            </p>
          )}
          <p className="text-xs sm:text-sm text-gray-400 mt-1">{task.createdAt}</p>
        </div>
      </div>

      {/* Right section: Actions */}
      <div className="flex gap-2 flex-shrink-0 mt-2 sm:mt-0">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center"
              title="Save"
            >
              <FontAwesomeIcon icon={faCheck} className="text-sm sm:text-base" />
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-3 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition flex items-center justify-center"
              title="Cancel"
            >
              <FontAwesomeIcon icon={faTimes} className="text-sm sm:text-base" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition flex items-center justify-center"
              title="Edit"
            >
              <FontAwesomeIcon icon={faEdit} className="text-sm sm:text-base" />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center"
              title="Delete"
            >
              <FontAwesomeIcon icon={faTrash} className="text-sm sm:text-base" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
