import React,{ useState } from "react";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      alert("Registered Successfully");
    } catch (err) {
      alert("Error registering");
    }
  };

  return (
    <div className="p-10 flex justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md w-96 space-y-4">
        <h1 className="text-xl font-bold">Register</h1>

    
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="bg-blue-500 text-white w-full p-2">Register</button>
      </form>
    </div>
  );
}
