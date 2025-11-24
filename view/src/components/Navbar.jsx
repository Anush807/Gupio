import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex gap-6">
      <Link to="/create-task">Create Task</Link>
      <Link to="/my-tasks">My Tasks</Link>
      <Link to="/assigned">Assigned to Me</Link>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </nav>
  );
}
