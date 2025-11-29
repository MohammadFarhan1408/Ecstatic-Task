import TaskItem from "./TaskItem";

const TaskList = ({
  tasks: taskList,
  onToggleComplete,
  onDelete,
  onEdit,
}) => {
  if (!taskList || taskList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center text-gray-500">
        <p className="text-base sm:text-lg font-medium">
          No tasks yet
        </p>
        <p className="text-sm mt-1 text-gray-400">
          Add a task above to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {taskList.map((taskItem) => (
        <TaskItem
          key={taskItem.id}
          task={taskItem}
          onToggleComplete={onToggleComplete}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TaskList;