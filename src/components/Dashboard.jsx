import React from "react";
import { useSelector } from "react-redux";
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

function Dashboard() {
  const currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

  const isAdmin =
    currentUser?.name === "admin" &&
    currentUser?.password === "admin";

  const employee = useSelector((state) => state.employee.employees);
  const task = useSelector((state) => state.task.tasks);

  // USER DASHBOARD DATA
  const userTasks = task.filter(
    (task) => task.assignemp === currentUser?.name
  );

  const myPendingTasks = userTasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const myInProgressTasks = userTasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const myCompletedTasks = userTasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // USER DASHBOARD
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-100 to-blue-100 p-6">
        <h1 className="text-4xl font-bold text-center mb-8 text-slate-800">
          My Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-2xl shadow-lg p-5 text-center hover:scale-105 transition-all duration-300">
            <h2 className="text-lg font-semibold">My Tasks</h2>
            <p className="text-3xl font-bold mt-2">
              {userTasks.length}
            </p>
          </div>

          <div className="bg-linear-to-r from-yellow-500 to-yellow-600 text-white rounded-2xl shadow-lg p-5 text-center hover:scale-105 transition-all duration-300">
            <h2 className="text-lg font-semibold">Pending</h2>
            <p className="text-3xl font-bold mt-2">
              {myPendingTasks}
            </p>
          </div>

          <div className="bg-linear-to-r from-purple-500 to-purple-600 text-white rounded-2xl shadow-lg p-5 text-center hover:scale-105 transition-all duration-300">
            <h2 className="text-lg font-semibold">In Progress</h2>
            <p className="text-3xl font-bold mt-2">
              {myInProgressTasks}
            </p>
          </div>

          <div className="bg-linear-to-r from-green-500 to-green-600 text-white rounded-2xl shadow-lg p-5 text-center hover:scale-105 transition-all duration-300">
            <h2 className="text-lg font-semibold">Completed</h2>
            <p className="text-3xl font-bold mt-2">
              {myCompletedTasks}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ADMIN DASHBOARD
  const totalPendingTask = task.filter(
    (task) => task.status === "Pending"
  ).length;

  const totalInprocessTask = task.filter(
    (task) => task.status === "In Progress"
  ).length;

  const totalCompletedTask = task.filter(
    (task) => task.status === "Completed"
  ).length;

  const recentEmployees = employee.slice(-3);
  const recentTasks = task.slice(-3);

  const chartData = [
    { name: "Pending", value: totalPendingTask },
    { name: "In Progress", value: totalInprocessTask },
    { name: "Completed", value: totalCompletedTask },
  ];

  const COLORS = ["#f59e0b", "#3b82f6", "#22c55e"];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-blue-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-slate-800">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <h2 className="text-lg font-semibold">
            Total Employees
          </h2>
          <p className="text-3xl font-bold mt-2">
            {employee.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <h2 className="text-lg font-semibold">
            Total Tasks
          </h2>
          <p className="text-3xl font-bold mt-2">
            {task.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <h2 className="text-lg font-semibold">
            Pending Tasks
          </h2>
          <p className="text-3xl font-bold mt-2">
            {totalPendingTask}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <h2 className="text-lg font-semibold">
            In Progress
          </h2>
          <p className="text-3xl font-bold mt-2">
            {totalInprocessTask}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-5 text-center hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
          <h2 className="text-lg font-semibold">
            Completed Tasks
          </h2>
          <p className="text-3xl font-bold mt-2">
            {totalCompletedTask}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300">
          <h2 className="text-xl font-semibold mb-4 text-slate-800">
            Recent Employees
          </h2>

          {recentEmployees.length === 0 ? (
            <p>No Employees</p>
          ) : (
            recentEmployees.map((emp) => (
              <div
                key={emp.id}
                className="py-3 px-3 rounded-lg hover:bg-slate-100 transition-all duration-300"
              >
                {emp.name}
              </div>
            ))
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300">
          <h2 className="text-xl font-semibold mb-4 text-slate-800">
            Recent Tasks
          </h2>

          {recentTasks.length === 0 ? (
            <p>No Tasks</p>
          ) : (
            recentTasks.map((task) => (
              <div
                key={task.id}
                className="py-3 px-3 rounded-lg hover:bg-slate-100 transition-all duration-300"
              >
                {task.title}
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 mt-6 hover:shadow-2xl transition-all duration-300">
        <h2 className="text-xl font-semibold mb-4 text-center text-slate-800">
          Task Status Distribution
        </h2>

        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;