import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import { LogOut } from "lucide-react";

const Home = () => {
  const [taskList, setTaskList] = useState([]);
  const [taskBeingEdited, setTaskBeingEdited] = useState(null);
  const [isLoadingTasks, setIsLoadingTasks] = useState(true);
  const [tasksError, setTasksError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [navigate]);

  const loadTasks = async () => {
    try {
      setIsLoadingTasks(true);
      setTasksError(null);
      const response = await axios.get("/api/tasks");
      setTaskList(response.data || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setTasksError("Unable to load tasks. Please try again.");
    } finally {
      setIsLoadingTasks(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (newTaskData) => {
    try {
      const response = await axios.post("/api/tasks", newTaskData);
      const createdTask = response.data;
      setTaskList((prevTaskList) => [...prevTaskList, createdTask]);
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const handleUpdateTask = async (taskId, taskUpdates) => {
    try {
      const response = await axios.put(`/api/tasks/${taskId}`, taskUpdates);
      const updatedTask = response.data;

      setTaskList((prevTaskList) =>
        prevTaskList.map((taskItem) =>
          taskItem.id === taskId ? updatedTask : taskItem
        )
      );
      setTaskBeingEdited(null);
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`/api/tasks/${taskId}`);
      setTaskList((prevTaskList) =>
        prevTaskList.filter((taskItem) => taskItem.id !== taskId)
      );
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleToggleTaskCompletion = async (taskId, nextCompletedState) => {
    try {
      const response = await axios.put(`/api/tasks/${taskId}`, {
        completed: nextCompletedState,
      });
      const updatedTask = response.data;

      setTaskList((prevTaskList) =>
        prevTaskList.map((taskItem) =>
          taskItem.id === taskId ? updatedTask : taskItem
        )
      );
    } catch (error) {
      console.error("Error toggling completion:", error);
    }
  };

  const handleLogoutClick = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <nav className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold text-blue-600">
            Task Manager
          </h1>
          <button
            type="button"
            onClick={handleLogoutClick}
            className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors text-sm sm:text-base"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </nav>
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        <TaskForm
          onAddTask={handleAddTask}
          onUpdateTask={handleUpdateTask}
          editingTask={taskBeingEdited}
          onCancelEdit={() => setTaskBeingEdited(null)}
        />

        <section className="mt-6 sm:mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-700">
              Your Tasks
            </h2>
            {isLoadingTasks && (
              <span className="text-xs sm:text-sm text-gray-400">
                Loading...
              </span>
            )}
          </div>

          {tasksError && (
            <div className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
              {tasksError}
            </div>
          )}

          <TaskList
            tasks={taskList}
            onToggleComplete={handleToggleTaskCompletion}
            onDelete={handleDeleteTask}
            onEdit={setTaskBeingEdited}
          />
        </section>
      </main>
    </div>
  );
};

export default Home;