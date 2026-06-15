import React from "react";
import { useState } from "react";
import { addTasks } from "../features/tasks/tasksSlice";
import { useDispatch, useSelector } from "react-redux";

function AddTasks() {
  const [title, setTitle] = useState("");
  const [des, setDes] = useState("");
  const [assignemp, setAssignemp] = useState("");

  const dispatch = useDispatch();

  const reduxEmployees = useSelector(
    (state) => state.employee.employees
  );

  const users =
    JSON.parse(localStorage.getItem("users")) || [];

  const merged = [...users, ...reduxEmployees];

  const uniqueEmployees = merged.filter(
    (emp, index, self) =>
      index === self.findIndex((e) => e.name === emp.name)
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const task = {
      id: Date.now(),
      title,
      des,
      assignemp,
      status: "Pending",
    };

    dispatch(addTasks(task));

    alert("Task Added Successfully ✅");

    setTitle("");
    setDes("");
    setAssignemp("");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-blue-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-lg p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-slate-800">
          Add Task
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <div>
            <label className="block mb-2 font-medium">
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter task title"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Description
            </label>

            <textarea
              value={des}
              onChange={(e) => setDes(e.target.value)}
              rows="4"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter task description"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Assign Employee
            </label>

            <select
              value={assignemp}
              onChange={(e) => setAssignemp(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Employee</option>

              {uniqueEmployees.map((emp) => (
                <option
                  key={emp.id || emp.name}
                  value={emp.name}
                >
                  {emp.name}
                  {emp.dept ? ` - ${emp.dept}` : ""}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTasks;