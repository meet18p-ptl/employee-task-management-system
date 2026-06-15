import React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addEmployee } from "../features/employees/employeeSlice";

function AddEmployee() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dept, setDept] = useState("");

  const dispatch = useDispatch();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const isAdmin =
    currentUser?.name === "admin" && currentUser?.password === "admin";

  if (!isAdmin) {
    return <h1>Access Denied</h1>;
  }

  const handleAddemp = (e) => {
    e.preventDefault();

    const employee = {
      id: Math.floor(Math.random() * 100),
      name,
      email,
      dept,
    };

    dispatch(addEmployee(employee));
    alert("Employee Added Successfully");
    setName("");
    setEmail("");
    setDept("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleAddemp}
        className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Add Employee</h1>

        <div className="mb-4">
          <label className="block mb-2">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2">Department</label>
          <input
            type="text"
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="w-full border rounded p-2"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add Employee
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
