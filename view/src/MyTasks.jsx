import React, { useEffect, useState } from "react";
import API from "./api";

export default function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/task/my-tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load tasks");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center text-lg font-semibold">
        Loading tasks...
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">My Created Tasks</h1>

      {tasks.length === 0 ? (
        <p className="text-gray-500 text-lg">No tasks created yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white shadow p-5 rounded border hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold">{task.title}</h2>

              {task.description && (
                <p className="text-gray-600 mt-1">{task.description}</p>
              )}

              <div className="mt-3 text-sm text-gray-700">
                <p>
                  <span className="font-medium">Assignee:</span>{" "}
                  {task.assignee?.email}
                </p>

                <p>
                  <span className="font-medium">Due:</span>{" "}
                  {task.dueDate?.slice(0, 10)}
                </p>

                <p>
                  <span className="font-medium">Status:</span>{" "}
                  <span
                    className={`px-2 py-1 rounded text-white ${
                      task.status === "completed"
                        ? "bg-green-600"
                        : task.status === "in-progress"
                        ? "bg-blue-600"
                        : "bg-gray-600"
                    }`}
                  >
                    {task.status}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
