import { useState, useEffect } from "react";
import { Plus, Save, X } from "lucide-react";

const TaskForm = ({
  onAddTask,
  onUpdateTask,
  editingTask,
  onCancelEdit,
}) => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskNote, setTaskNote] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTaskTitle(editingTask.title);
      setTaskNote(editingTask.description || "");
    } else {
      setTaskTitle("");
      setTaskNote("");
    }
  }, [editingTask]);

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!taskTitle.trim()) return;

    const taskPayload = {
      title: taskTitle,
      description: taskNote,
    };

    if (editingTask) {
      onUpdateTask(editingTask.id, taskPayload);
    } else {
      onAddTask(taskPayload);
      setTaskTitle("");
      setTaskNote("");
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="bg-white p-4 sm:p-6 rounded-lg shadow-md mb-6 w-full max-w-xl mx-auto"
    >
      <h3 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">
        {editingTask ? "Edit Task" : "Add New Task"}
      </h3>
      <div className="mb-4">
        <label
          htmlFor="taskTitle"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Task Title
        </label>
        <input
          id="taskTitle"
          type="text"
          placeholder="Enter task title"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      <div className="mb-5">
        <label
          htmlFor="taskNote"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Task Description
        </label>
        <textarea
          id="taskNote"
          rows={3}
          placeholder="Optional details about the task"
          value={taskNote}
          onChange={(e) => setTaskNote(e.target.value)}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2 px-4 rounded-md transition"
        >
          {editingTask ? <Save size={18} /> : <Plus size={18} />}
          {editingTask ? "Update Task" : "Add Task"}
        </button>

        {editingTask && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="flex items-center justify-center gap-2 bg-gray-500 hover:bg-gray-600 text-white text-sm font-medium py-2 px-4 rounded-md transition"
          >
            <X size={18} />
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;