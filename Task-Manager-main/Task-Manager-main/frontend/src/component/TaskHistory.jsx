import { useEffect, useState } from "react";
import {
  deleteTask,
  retrieveAllTasksforsort,
  retrieveAllTasksforsortdesc,
} from "../service/TaskApiService";
import { useNavigate } from "react-router-dom";
import "./taskHistory.css";

const TaskHistory = () => {
  const [tasks, setTasks] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");
  const [filterOption, setFilterOption] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const navigate = useNavigate();
  const userId = sessionStorage["userid"];

  useEffect(() => {
    fetchTasks();
  }, [sortOrder]);

  const fetchTasks = async () => {
    try {
      const response =
        sortOrder === "asc"
          ? await retrieveAllTasksforsort(userId)
          : await retrieveAllTasksforsortdesc(userId);
      setAllTasks(response.data);
      applyFilters(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const applyFilters = (baseData = allTasks) => {
    let filtered = [...baseData];

    if (filterOption === "dueToday") {
      const today = new Date().toISOString().split("T")[0];
      filtered = filtered.filter((task) => task.dueDate === today);
    } else if (filterOption === "highPriority") {
      filtered = filtered.filter(
        (task) => task.priority?.toLowerCase() === "high"
      );
    }

    if (priorityFilter) {
      filtered = filtered.filter(
        (task) =>
          task.priority?.toLowerCase() === priorityFilter.toLowerCase()
      );
    }

    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (task) =>
          task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          task.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setTasks(filtered);
    setCurrentPage(1); // Reset to first page on filter
  };

  useEffect(() => {
    applyFilters();
  }, [filterOption, searchTerm, priorityFilter]);

  const handleDelete = async (taskId) => {
    try {
      await deleteTask(taskId);
      const updated = allTasks.filter((task) => task.id !== taskId);
      setAllTasks(updated);
      applyFilters(updated);
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleEdit = (taskId) => navigate(`/edit-task/${taskId}`);
  const handleView = (taskId) => navigate(`/view-task/${taskId}`);
  const handleBack = () => navigate(`/tasks`);
  const handleSort = () =>
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));

  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(tasks.length / tasksPerPage);

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <div className="tasks-main">
      <div className="task-history-container">
        <h2 className="heading">📋 Task List</h2>

        <div className="filter-bar">
          <select
            value={filterOption}
            onChange={(e) => setFilterOption(e.target.value)}
            className="filter-select"
          >
            <option value="">All Tasks</option>
            <option value="dueToday">Due Today</option>
            <option value="highPriority">High Priority</option>
          </select>

          <input
            type="text"
            placeholder="Search title or description..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-btn" onClick={() => applyFilters()}>
            Search
          </button>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="filter-select"
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table className="task-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Title</th>
                <th>Created</th>
                <th onClick={handleSort} className="sortable">
                  Due Date {sortOrder === "asc" ? "▲" : "▼"}
                </th>
                <th>Priority</th>
                <th colSpan={3}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentTasks.length === 0 ? (
                <tr>
                  <td colSpan="8" className="no-tasks">
                    No tasks found
                  </td>
                </tr>
              ) : (
                currentTasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.completed ? "✔️" : "⌛"}</td>
                    <td>{task.title}</td>
                    <td>{task.taskCreatedAt}</td>
                    <td>{task.dueDate}</td>
                    <td>{task.priority}</td>
                    <td>
                      <button
                        className=" delete-btn"
                        onClick={() => handleDelete(task.id)}
                      >
                        Delete
                      </button>
                    </td>
                    <td>
                      <button
                        className=" edit-btn"
                        onClick={() => handleEdit(task.id)}
                      >
                        Edit
                      </button>
                    </td>
                    <td>
                      <button
                        className=" view-btn"
                        onClick={() => handleView(task.id)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="pagenation-main">
          <button className="btn back-btn" onClick={handleBack}>
            ⬅️ Back
          </button>
          {tasks.length > tasksPerPage && (
            <div className="pagination">
              <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
                ⬅️ Prev
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  className={currentPage === i + 1 ? "active-page" : ""}
                  onClick={() => goToPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
                Next ➡️
              </button>
            </div>
          )}


        </div>
      </div>
    </div>
  );
};

export default TaskHistory;
