import React, { useEffect, useState } from "react";
import API from "../api";

export default function AssignedToMe() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/task/assigned-to-me");
      setTasks(res.data);
    } catch (err) {
      alert("Error loading tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await API.put(`/task/update/${taskId}`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      alert("Unable to update status");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Tasks Assigned To Me</h1>

      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks assigned to you.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-5 shadow rounded border hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold">{task.title}</h2>
              <p className="text-gray-600 mt-1">{task.description}</p>

              <div className="mt-3 text-sm space-y-1">
                <p>
                  <span className="font-medium">Created By:</span>{" "}
                  {task.createdBy?.email}
                </p>

                <p>
                  <span className="font-medium">Due Date:</span>{" "}
                  {task.dueDate?.slice(0, 10)}
                </p>

                <div className="flex items-center gap-2">
                  <span className="font-medium">Status:</span>

                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task._id, e.target.value)
                    }
                    className="border p-1 rounded"
                  >
                    <option value="todo">Todo</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
