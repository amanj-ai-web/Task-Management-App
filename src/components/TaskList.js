import PropTypes from 'prop-types';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onDeleteTask, onToggleTask, onUpdateTask }) => {
  return (
    <div className="space-y-4">
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={onDeleteTask}
            onToggle={onToggleTask}
            onUpdate={onUpdateTask}
          />
        ))
      ) : (
        <p className="text-center text-gray-400 mt-6 text-lg">
          No tasks yet. Add a new task to get started!
        </p>
      )}
    </div>
  );
};

TaskList.propTypes = {
  tasks: PropTypes.array.isRequired,
  onDeleteTask: PropTypes.func.isRequired,
  onToggleTask: PropTypes.func.isRequired,
  onUpdateTask: PropTypes.func.isRequired,
};

export default TaskList;
