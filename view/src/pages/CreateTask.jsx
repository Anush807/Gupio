import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function CreateTask() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assigneeEmail, setAssigneeEmail] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!title.trim() || !assigneeEmail.trim() || !dueDate) {
      setError("Title, assignee email and due date are required.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        assigneeEmail: assigneeEmail.trim(),
        dueDate, // send ISO date string from input
      };

      await API.post("/task/create", payload);

      // success
      setLoading(false);
      // Option 1: show success then redirect
      alert("Task created successfully");
      navigate("/my-tasks");
    } catch (err) {
      setLoading(false);
      console.error(err);
      const msg =
        err?.response?.data?.message || "Failed to create task. Try again.";
      setError(msg);
    }
  };

  return (
    <div className="p-10 flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 shadow w-full max-w-lg space-y-4 rounded"
      >
        <h1 className="text-2xl font-bold">Create Task</h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 rounded text-sm">{error}</div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Title *</label>
          <input
            type="text"
            placeholder="Task title"
            className="w-full border p-2 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            placeholder="Short description (optional)"
            className="w-full border p-2 rounded min-h-[80px]"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Assignee Email *
          </label>
          <input
            type="email"
            placeholder="assignee@example.com"
            className="w-full border p-2 rounded"
            value={assigneeEmail}
            onChange={(e) => setAssigneeEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Due Date *</label>
          <input
            type="date"
            className="w-full border p-2 rounded"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className={`px-4 py-2 rounded text-white ${
              loading ? "bg-gray-400" : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {loading ? "Creating..." : "Create Task"}
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded border"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
