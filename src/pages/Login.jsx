import React from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../features/auth/authSlice";
import { useDispatch } from "react-redux";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Admin Login
    if (name === "admin" && password === "admin") {
      const adminUser = {
        id: 0,
        name: "admin",
        password: "admin",
      };

      dispatch(login(adminUser));
      localStorage.setItem("currentUser", JSON.stringify(adminUser));
      navigate("/");
      return;
    }

    // Normal User Login
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (user) => user.name === name && user.password === password,
    );

    if (!user) {
      alert("Invalid Credentials");
      return;
    }

    dispatch(login(user));
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        <input
          type="text"
          placeholder="Enter Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded mb-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Login
        </button>

        <p className="text-center mt-4">
          Create new AC?{" "}
          <Link to="/register" className="text-blue-600 font-semibold">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
