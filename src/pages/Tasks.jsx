import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteTasks,
  updateTaskStatus,
} from "../features/tasks/tasksSlice";

function Tasks() {
  const dispatch = useDispatch();

  const currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

  const isAdmin =
    currentUser?.name === "admin" &&
    currentUser?.password === "admin";

  const allTasks = useSelector(
    (state) => state.task.tasks
  );

  const tasks = isAdmin
    ? allTasks
    : allTasks.filter(
        (task) => task.assignemp === currentUser.name
      );

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-blue-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-slate-800">
        Task List
      </h1>

      {tasks.length === 0 ? (
        <div className="text-center text-xl font-semibold">
          No Task Found
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <h2 className="text-xl font-bold text-slate-800 mb-3">
                  Task:{task.title}
              </h2>

              <p className="text-gray-600 mb-3">
                Description:{task.des}
              </p>

              <p className="mb-2">
                <span className="font-semibold">
                  Assigned To:
                </span>{" "}
                {task.assignemp}
              </p>

              <p className="mb-4">
                <span className="font-semibold">
                  Status:
                </span>{" "}
                {task.status}
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() =>
                    dispatch(
                      updateTaskStatus({
                        id: task.id,
                        status: "Pending",
                      })
                    )
                  }
                  className="bg-yellow-500 text-white px-3 py-2 rounded-lg hover:bg-yellow-600 transition"
                >
                  Pending
                </button>

                <button
                  onClick={() =>
                    dispatch(
                      updateTaskStatus({
                        id: task.id,
                        status: "In Progress",
                      })
                    )
                  }
                  className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  In Progress
                </button>

                <button
                  onClick={() =>
                    dispatch(
                      updateTaskStatus({
                        id: task.id,
                        status: "Completed",
                      })
                    )
                  }
                  className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition"
                >
                  Completed
                </button>

                {isAdmin && (
                  <button
                    onClick={() =>
                      dispatch(deleteTasks(task.id))
                    }
                    className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;