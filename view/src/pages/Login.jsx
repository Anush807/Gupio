import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = { email, password };

    try {
      const res = await API.post("/auth/login", data);
      localStorage.setItem("token", res.data.token);
      alert("Login successful");
      navigate("/create-task")

    } catch (err) {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="p-10 flex justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 shadow w-96 space-y-4">
        <h1 className="text-xl font-bold">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-green-600 text-white w-full p-2">
          Login
        </button>
      </form>
    </div>
  );
}
