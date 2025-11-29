import { CheckCircle, Circle, Trash2, Edit } from "lucide-react";

const TaskItem = ({ task: taskItem, onToggleComplete, onDelete, onEdit }) => {
  const isCompleted = taskItem.completed;

  const handleToggleStatus = () => {
    onToggleComplete(taskItem.id, !isCompleted);
  };

  const handleEditClick = () => {
    onEdit(taskItem);
  };

  const handleDeleteClick = () => {
    onDelete(taskItem.id);
  };

  return (
    <div
      className={`
        bg-white rounded-lg shadow-sm border-l-4 mb-4 
        flex flex-col sm:flex-row sm:items-center sm:justify-between
        gap-3 p-4 transition-all hover:shadow-md
        ${isCompleted ? "border-green-500 bg-gray-50" : "border-blue-500"}
      `}
    >
      <div className="flex-1">
        <h4
          className={`
            text-base sm:text-lg font-semibold
            ${isCompleted ? "line-through text-gray-500" : "text-gray-800"}
          `}
        >
          {taskItem.title}
        </h4>
        {taskItem.description && (
          <p
            className={`
              text-sm sm:text-base mt-1 text-gray-600
              ${isCompleted ? "line-through text-gray-400" : ""}
            `}
          >
            {taskItem.description}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2 sm:gap-3 self-end sm:self-auto">
        <button
          type="button"
          onClick={handleToggleStatus}
          className={`
            p-2 rounded-full transition-colors 
            ${isCompleted
              ? "text-green-500 hover:bg-green-100"
              : "text-gray-400 hover:text-green-500 hover:bg-gray-100"}
          `}
          title={isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
          aria-label={isCompleted ? "Mark task as incomplete" : "Mark task as completed"}
        >
          {isCompleted ? <CheckCircle size={22} /> : <Circle size={22} />}
        </button>

        <button
          type="button"
          onClick={handleEditClick}
          className="p-2 text-blue-500 hover:bg-blue-100 rounded-full transition-colors"
          title="Edit Task"
          aria-label="Edit task"
        >
          <Edit size={20} />
        </button>

        <button
          type="button"
          onClick={handleDeleteClick}
          className="p-2 text-red-500 hover:bg-red-100 rounded-full transition-colors"
          title="Delete Task"
          aria-label="Delete task"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;